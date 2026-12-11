"""Offline seed-to-candidate ranking on generated account histories."""

import argparse
import hashlib
import json
import math
import random
import re
from pathlib import Path

import torch
from torch import nn
from torch.nn import functional as F

ROOT = Path(__file__).resolve().parent
RULES = ("name_stem", "number_suffix", "avatar")
LIMITS = {"name_stem": 1, "number_suffix": 1, "avatar": 0.75}


def profiles(count, rng):
    records = []
    for i in range(count):
        stem = "user" + "".join(rng.choices("abcdefghjkmnpqrstuvwxyz", k=4))
        suffix = str(rng.randrange(10, 99))
        avatar = rng.getrandbits(16)
        topic = rng.randrange(8)

        def snapshot(platform, drift):
            name = (
                stem if rng.random() > drift else rng.choice(["studio", "daily", "art"])
            )
            tail = suffix if rng.random() > drift else str(rng.randrange(10, 99))
            image = avatar ^ sum(
                1 << k for k in rng.sample(range(16), rng.randrange(4))
            )
            if rng.random() < drift:
                image = rng.getrandbits(16)
            return dict(
                name=name + tail,
                avatar=image if rng.random() > 0.2 else None,
                topic=topic if rng.random() > drift else rng.randrange(8),
                platform=platform,
            )

        records.append(
            dict(
                key=i,
                seed=snapshot(0, 0.1),
                history=[snapshot(0, 0.15) for _ in range(4)],
                target=snapshot(1, 0.38),
            )
        )
    return records


def features(p):
    vec = torch.zeros(60)
    name = p["name"]
    for i in range(len(name) - 1):
        slot = hashlib.sha256(name[i : i + 2].encode()).digest()[0] % 32
        vec[slot] = 1
    if p["avatar"] is not None:
        for j in range(16):
            vec[32 + j] = (p["avatar"] >> j) & 1
        vec[48] = 1
    vec[49 + p["topic"]] = 1
    vec[57 + p["platform"]] = 1
    vec[59] = len(name) / 16
    return vec


def signals(a, b):
    def split(p):
        return re.fullmatch(r"(.*?)([0-9]+)", p["name"]).groups()

    x, y = split(a), split(b)
    image = (
        None
        if a["avatar"] is None or b["avatar"] is None
        else 1 - (a["avatar"] ^ b["avatar"]).bit_count() / 16
    )
    return dict(
        name_stem=float(x[0] == y[0]), number_suffix=float(x[1] == y[1]), avatar=image
    )


def validate(seed, background, allowed):
    positive = [signals(seed["seed"], p) for p in seed["history"]]
    negative = [
        signals(seed["seed"], p["seed"]) for p in background if p["key"] != seed["key"]
    ]
    retained = []
    for key in allowed:

        def hits(rows):
            return sum(r[key] is not None and r[key] >= LIMITS[key] for r in rows)

        tp, fp = hits(positive), hits(negative)
        if tp >= len(positive) / 2 and tp / max(1, tp + fp) >= 0.65:
            retained.append(key)
    return retained


class Network(nn.Module):
    def __init__(self, feature_count=60):
        super().__init__()
        self.identity = nn.Sequential(
            nn.Linear(feature_count, 48), nn.ReLU(), nn.Linear(48, 16)
        )
        self.env = nn.ModuleList(nn.Linear(feature_count, 6) for _ in range(2))
        self.decoder = nn.Linear(22, feature_count)
        self.rule_head = nn.Linear(16, 3)


def bound(critic, z, e):
    joint = critic(torch.cat([z, e], 1)).flatten()
    shuffled = critic(
        torch.cat([z, e[torch.randperm(len(e), device=e.device)]], 1)
    ).flatten()
    return joint.mean() - torch.logsumexp(shuffled, 0) + math.log(len(e))


def train(data, allowed, mi_weight, rule_weight, device):
    torch.manual_seed(19)
    model = Network().to(device)
    critic = nn.Sequential(nn.Linear(22, 32), nn.Tanh(), nn.Linear(32, 1)).to(device)
    opt = torch.optim.Adam(model.parameters(), lr=0.003)
    est = torch.optim.Adam(critic.parameters(), lr=0.001)
    x = torch.stack([features(r[k]) for r in data for k in ("seed", "target")]).to(
        device
    )
    targets, masks = [], []
    for r in data:
        keep = validate(r, data, allowed)
        for k in ("seed", "target"):
            s = signals(r["seed"], r[k])
            masks.append([q in keep and s[q] is not None for q in RULES])
            targets.append(
                [float(s[q] is not None and s[q] >= LIMITS[q]) for q in RULES]
            )
    mask = torch.tensor(masks, device=device)
    target = torch.tensor(targets, device=device)
    for _ in range(120):
        z = model.identity(x)
        e = torch.stack([enc(x[i::2]) for i, enc in enumerate(model.env)], 1).reshape(
            -1, 6
        )
        est.zero_grad()
        (-bound(critic, z.detach(), e.detach())).backward()
        est.step()
        recon = F.mse_loss(model.decoder(torch.cat([z, e], 1)), x)
        rule = F.binary_cross_entropy_with_logits(
            model.rule_head(z), target, reduction="none"
        )
        pair = F.normalize(z[::2]) @ F.normalize(z[1::2]).T / 0.12
        loss = (
            recon
            + F.cross_entropy(pair, torch.arange(len(data), device=device))
            + rule_weight * (rule * mask).sum() / mask.sum().clamp_min(1)
            + mi_weight * bound(critic, z, e)
        )
        opt.zero_grad()
        loss.backward()
        opt.step()
    return model


@torch.no_grad()
def evaluate(model, train_rows, test, allowed, mode, pool_size):
    rng = random.Random(29)
    rows = []
    device = next(model.parameters()).device
    for seed in test:
        candidates = rng.sample([r for r in test if r is not seed], pool_size - 1) + [
            seed
        ]
        rng.shuffle(candidates)
        rules = validate(seed, train_rows, allowed)
        z = model.identity(features(seed["seed"]).to(device))
        ranked = []
        for r in candidates:
            s = signals(seed["seed"], r["target"])
            applicable = [k for k in rules if s[k] is not None]
            hits = [k for k in applicable if s[k] >= LIMITS[k]]
            cosine = F.cosine_similarity(
                z, model.identity(features(r["target"]).to(device)), dim=0
            ).item()
            score = cosine
            keep = True
            if mode in ("rules+fingerprint", "soft") and applicable:
                keep = mode == "soft" or bool(hits)
                score = 0.8 * cosine + 0.2 * len(hits) / len(applicable)
            if mode == "name":
                score = (s["name_stem"] + s["number_suffix"]) / 2
            ranked.append(
                dict(
                    candidate=r["key"],
                    platform="synthetic_B",
                    cosine=cosine,
                    score=score,
                    applicable=applicable,
                    hits=hits,
                    retained=keep,
                )
            )
        ranked.sort(key=lambda c: c["score"], reverse=True)
        kept = [c for c in ranked if c["retained"]]
        for position, candidate in enumerate(kept, 1):
            candidate["retained_rank"] = position
        rank = next(
            (i for i, c in enumerate(kept, 1) if c["candidate"] == seed["key"]), 0
        )
        rows.append(dict(seed=seed["key"], rules=rules, rank=rank, candidates=ranked))
    return rows


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--rules", type=Path)
    parser.add_argument("--out", type=Path, default=ROOT / "results" / "synthetic")
    parser.add_argument("--candidates", type=int, choices=range(1, 6), default=5)
    parser.add_argument("--device", choices=("cpu", "cuda"), default="cpu")
    args = parser.parse_args()
    if args.device == "cuda" and not torch.cuda.is_available():
        parser.error(
            "CUDA unavailable. Check the AutoDL instance and PyTorch environment."
        )
    device = torch.device(args.device)
    allowed = json.loads(args.rules.read_text()) if args.rules else list(RULES)
    if not allowed or any(k not in RULES for k in allowed):
        raise ValueError("Unknown or empty rule list")
    torch.set_num_threads(1)
    data = profiles(180, random.Random(11))
    train_rows, test = data[:120], data[120:]
    args.out.mkdir(exist_ok=True, parents=True)
    metrics = {}
    for label, mi, rw, mode in [
        ("full", 0.1, 0.3, "rules+fingerprint"),
        ("cosine", 0.1, 0.3, "cosine"),
        ("soft_rules", 0.1, 0.3, "soft"),
        ("without_mi", 0, 0.3, "rules+fingerprint"),
        ("without_rules", 0.1, 0, "cosine"),
        ("name", 0, 0, "name"),
    ]:
        model = train(train_rows, allowed, mi, rw, device)
        rows = evaluate(model, train_rows, test, allowed, mode, args.candidates)
        ranks = [r["rank"] for r in rows]
        metrics[label] = dict(
            top1=ranks.count(1) / len(rows),
            mrr=sum(1 / k for k in ranks if k) / len(rows),
            true_candidate_filtered=ranks.count(0),
            queries=len(rows),
        )
        if label == "full":
            torch.save(model.cpu().state_dict(), args.out / "model.pt")
            (args.out / "rankings.json").write_text(json.dumps(rows, indent=2))
    result = dict(
        dataset="synthetic",
        device=str(device),
        train_identities=120,
        test_identities=60,
        candidates_per_query=args.candidates,
        rule_source=str(args.rules) if args.rules else "handwritten",
        rules=allowed,
        metrics=metrics,
    )
    (args.out / "metrics.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
