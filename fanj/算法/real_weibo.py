"""Weak-label Weibo/Xiaohongshu experiment with a shared fixed candidate pool."""

import argparse
import csv
import hashlib
import json
import random
import re
from pathlib import Path

import torch
from torch import nn
from torch.nn import functional as F

from experiment import Network, bound
from weak_baseline import account, sample_candidates, similarities

RULE_NAMES = ("nickname_stem", "number_suffix", "avatar_dhash")
THRESHOLDS = (1.0, 1.0, 0.85)
FEATURE_COUNT = 196


def load_pairs(base):
    with (base / "候选账号对.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    pairs, seen = {}, [set(), set()]
    columns = ("微博账号记录", "小红书账号记录")
    for key, row in enumerate(rows):
        paths = [(base / row[column]).resolve() for column in columns]
        try:
            values = tuple(account(base, row[column]) for column in columns)
        except FileNotFoundError:
            continue
        for path, platform_seen in zip(paths, seen):
            if path in platform_seen:
                raise ValueError("Repeated platform account path in candidate index")
            platform_seen.add(path)
        pairs[key] = values
    return pairs, len(rows)


def pools(pairs, keys, excluded=None):
    excluded = excluded or {}
    rng = random.Random(29)
    return {
        key: sample_candidates(
            [
                other
                for other in keys
                if other != key and other not in excluded.get(key, ())
            ],
            key,
            rng,
            lambda other: similarities(
                (pairs[key][0][0], None), (pairs[other][1][0], None)
            )[0]
            or 0,
        )
        for key in keys
    }


def rule_signals(left, right):
    def parts(name):
        match = re.fullmatch(r"(.*?)([0-9]+)", name)
        return match.groups() if match else (name, "")

    stem_a, suffix_a = parts(left[0])
    stem_b, suffix_b = parts(right[0])
    _, image, _ = similarities(left, right)
    return (
        float(stem_a == stem_b) if stem_a and stem_b else None,
        float(suffix_a == suffix_b) if suffix_a and suffix_b else None,
        image,
    )


def hits(values):
    return [
        None if value is None else value >= limit
        for value, limit in zip(values, THRESHOLDS)
    ]


def calibrate(pairs, candidate_pools):
    records = [
        (candidate == key, hits(rule_signals(pairs[key][0], pairs[candidate][1])))
        for key, candidates in candidate_pools.items()
        for candidate in candidates
    ]
    audit = {}
    for index, name in enumerate(RULE_NAMES):
        positives = [signal[index] for positive, signal in records if positive]
        negatives = [signal[index] for positive, signal in records if not positive]
        tp, fp = positives.count(True), negatives.count(True)
        coverage = tp / len(positives)
        precision = tp / (tp + fp) if tp + fp else 0.0
        observed_negatives = len(negatives) - negatives.count(None)
        audit[name] = dict(
            threshold=THRESHOLDS[index],
            weak_positive_hits=tp,
            positive_pairs=len(positives),
            observed_positive_pairs=len(positives) - positives.count(None),
            unlisted_candidate_hits=fp,
            observed_unlisted_candidates=observed_negatives,
            coverage=coverage,
            weak_precision=precision,
            selected=coverage >= 0.1 and precision >= 0.75,
        )
    return audit


def features(profile, side):
    name, avatar = profile
    vec = torch.zeros(FEATURE_COUNT)
    wrapped = "^" + name + "$"
    for width in (1, 2):
        for index in range(len(wrapped) - width + 1):
            token = wrapped[index : index + width].encode()
            location = (
                int.from_bytes(hashlib.blake2s(token, digest_size=2).digest(), "big")
                % 128
            )
            vec[location] = 1.0
    if avatar is not None:
        vec[128:192] = torch.tensor([(avatar >> i) & 1 for i in range(64)])
        vec[192] = 1
    vec[193] = min(len(name), 32) / 32
    vec[194 + side] = 1
    return vec


def training_batch(vectors, pairs, keys, active, device):
    source, target = vectors[keys].unbind(dim=1)
    if not active:
        return source, target, torch.arange(len(keys), device=device), None, None
    signals = [
        hits(rule_signals(pairs[left][0], pairs[right][1]))
        for left in keys
        for right in keys
    ]
    mask = torch.tensor(
        [
            [index in active and value is not None for index, value in enumerate(row)]
            for row in signals
        ],
        device=device,
    )
    labels = torch.tensor(
        [[float(bool(value)) for value in row] for row in signals], device=device
    )
    truth = torch.arange(len(keys), device=device)
    return source, target, truth, mask, labels


def fit(
    vectors,
    pairs,
    keys,
    active,
    device,
    mi_weight,
    rule_weight,
    *,
    batch_size=None,
    epochs=120,
    seed=19,
    model_factory=Network,
):
    torch.manual_seed(seed)
    model = model_factory(FEATURE_COUNT).to(device)
    critic = nn.Sequential(nn.Linear(22, 32), nn.Tanh(), nn.Linear(32, 1)).to(device)
    optimizer = torch.optim.Adam(model.parameters(), lr=0.003)
    estimator = torch.optim.Adam(critic.parameters(), lr=0.001)
    size = batch_size or len(keys)
    batches = [
        training_batch(
            vectors,
            pairs,
            keys[start : start + size],
            active if rule_weight else (),
            device,
        )
        for start in range(0, len(keys), size)
    ]
    order = list(range(len(batches)))
    rng = random.Random(seed)
    for _ in range(epochs):
        rng.shuffle(order)
        for index in order:
            source, target, truth, mask, labels = batches[index]
            left, right = model.identity(source), model.identity(target)
            identity = torch.cat((left, right))
            environment = torch.cat((model.env[0](source), model.env[1](target)))
            if mi_weight:
                estimator.zero_grad()
                (-bound(critic, identity.detach(), environment.detach())).backward()
                estimator.step()
            reconstructed = model.decoder(torch.cat((identity, environment), dim=1))
            reconstruction = F.mse_loss(reconstructed, torch.cat((source, target)))
            correlation = F.normalize(left) @ F.normalize(right).T / 0.12
            loss = (
                reconstruction
                + (
                    F.cross_entropy(correlation, truth)
                    + F.cross_entropy(correlation.T, truth)
                )
                / 2
            )
            if rule_weight and active:
                difference = (
                    (left[:, None, :] - right[None, :, :]).abs().reshape(-1, 16)
                )
                rule_loss = F.binary_cross_entropy_with_logits(
                    model.rule_head(difference), labels, reduction="none"
                )
                loss = loss + rule_weight * (
                    rule_loss * mask
                ).sum() / mask.sum().clamp_min(1)
            if mi_weight:
                loss = loss + mi_weight * bound(critic, identity, environment)
            optimizer.zero_grad()
            loss.backward()
            optimizer.step()
    return model.eval()


@torch.no_grad()
def evaluate(vectors, pairs, candidates, model, active, mode):
    embedding = F.normalize(model.identity(vectors), dim=-1)
    ranks, records = [], []
    for key, pool in candidates.items():
        rows = []
        for other in pool:
            left, right = pairs[key][0], pairs[other][1]
            _, _, baseline = similarities(left, right)
            values = hits(rule_signals(left, right))
            applicable = [index for index in active if values[index] is not None]
            matched = [index for index in applicable if values[index]]
            cosine = (embedding[key, 0] * embedding[other, 1]).sum().item()
            score = baseline if mode == "baseline" else cosine
            if mode in ("hard", "soft") and applicable:
                score = 0.8 * cosine + 0.2 * len(matched) / len(applicable)
            keep = score is not None and (
                mode != "hard" or not applicable or bool(matched)
            )
            rows.append(
                dict(
                    candidate_row=other,
                    cosine=cosine,
                    score=score,
                    retained=keep,
                    applicable=[RULE_NAMES[i] for i in applicable],
                    hits=[RULE_NAMES[i] for i in matched],
                )
            )
        rows.sort(
            key=lambda row: float("-inf") if row["score"] is None else row["score"],
            reverse=True,
        )
        kept = [row for row in rows if row["retained"]]
        rank = next(
            (i for i, row in enumerate(kept, 1) if row["candidate_row"] == key), 0
        )
        ranks.append(rank)
        records.append(dict(seed_row=key, rank=rank, candidates=rows))
    return (
        dict(
            queries=len(ranks),
            top1=ranks.count(1) / len(ranks),
            mrr=sum(1 / rank for rank in ranks if rank) / len(ranks),
            correct_candidate_not_retained=ranks.count(0),
        ),
        records,
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    pairs, indexed = load_pairs(args.data)
    run(pairs, args.out, {"indexed_groups": indexed})


def run(pairs, output, metadata, excluded=None, batch_size=None, epochs=120):
    if not torch.cuda.is_available():
        raise RuntimeError("Run this experiment on the AutoDL GPU instance")
    device = torch.device("cuda")
    keys = list(pairs)
    random.Random(19).shuffle(keys)
    if len(keys) < 50:
        raise ValueError("At least 50 readable groups required")
    train_end, calibration_end = round(len(keys) * 0.63), round(len(keys) * 0.79)
    train, calibration, test = (
        keys[:train_end],
        keys[train_end:calibration_end],
        keys[calibration_end:],
    )
    calibration_pools = pools(pairs, calibration, excluded)
    test_pools = pools(pairs, test, excluded)
    audit = calibrate(pairs, calibration_pools)
    active = [i for i, name in enumerate(RULE_NAMES) if audit[name]["selected"]]
    vectors = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device=device)
    for key, (left, right) in pairs.items():
        vectors[key] = torch.stack((features(left, 0), features(right, 1))).to(device)
    model = fit(
        vectors,
        pairs,
        train,
        active,
        device,
        0.1,
        0.3,
        batch_size=batch_size,
        epochs=epochs,
    )
    no_mi = fit(
        vectors,
        pairs,
        train,
        active,
        device,
        0,
        0.3,
        batch_size=batch_size,
        epochs=epochs,
    )
    no_rules = fit(
        vectors,
        pairs,
        train,
        active,
        device,
        0.1,
        0,
        batch_size=batch_size,
        epochs=epochs,
    )
    metrics, rankings = {}, {}
    for label, network, mode in [
        ("nickname_avatar_baseline", model, "baseline"),
        ("fingerprint", model, "cosine"),
        ("soft_rules", model, "soft"),
        ("hard_rules", model, "hard"),
        ("soft_without_mi", no_mi, "soft"),
        ("fingerprint_without_rule_loss", no_rules, "cosine"),
    ]:
        metrics[label], rankings[label] = evaluate(
            vectors, pairs, test_pools, network, active, mode
        )
    result = dict(
        device=str(device),
        label_scope="unverified list agreement",
        **metadata,
        epochs=epochs,
        batch_size=batch_size or len(train),
        readable_groups=len(pairs),
        training_groups=len(train),
        calibration_groups=len(calibration),
        test_groups=len(test),
        candidate_pool="four closest nicknames within held-out split plus listed target",
        rule_validation="cross-platform weak pairs and unlisted candidates, not verified source histories",
        rules=audit,
        metrics=metrics,
    )
    output.mkdir(parents=True, exist_ok=True)
    for filename, data in [
        ("metrics.json", result),
        ("rankings.json", rankings),
        (
            "splits.json",
            dict(
                train=train, calibration=calibration, test=test, test_pools=test_pools
            ),
        ),
    ]:
        (output / filename).write_text(json.dumps(data, indent=2))
    torch.save(model.cpu().state_dict(), output / "model.pt")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
