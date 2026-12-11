"""Compare nonlinear additive and joint reconstruction, with matched MINE controls."""

import argparse
from functools import partial
import json
from pathlib import Path

import torch
from torch import nn

from experiment import Network
from platform_probe import difference_interval, encode, probe
from real_uil import load_pairs as load_uil
from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, fit, load_pairs


class AdditiveDecoder(nn.Module):
    def __init__(self, feature_count):
        super().__init__()
        self.identity_component = nn.Sequential(
            nn.Linear(16, 25), nn.ReLU(), nn.Linear(25, feature_count)
        )
        self.environment_component = nn.Sequential(
            nn.Linear(6, 25), nn.ReLU(), nn.Linear(25, feature_count, bias=False)
        )

    def components(self, encoding):
        identity, environment = encoding.split((16, 6), dim=-1)
        return self.identity_component(identity), self.environment_component(environment)

    def forward(self, encoding):
        identity, environment = self.components(encoding)
        return identity + environment


class RemovePlatformTag(nn.Module):
    def forward(self, x):
        return torch.cat((x[..., :-2], torch.zeros_like(x[..., -2:])), dim=-1)


def model_with_decoder(feature_count, variant, hide_identity_platform_tag=False):
    model = Network(feature_count)
    if hide_identity_platform_tag:
        model.identity = nn.Sequential(RemovePlatformTag(), model.identity)
    if variant == "additive":
        model.decoder = AdditiveDecoder(feature_count)
    elif variant == "joint":
        model.decoder = nn.Sequential(
            nn.Linear(22, 48), nn.ReLU(), nn.Linear(48, feature_count)
        )
    else:
        raise ValueError(variant)
    return model


def linear_cka(a, b):
    a = a.flatten(0, 1).double()
    b = b.flatten(0, 1).double()
    a, b = a-a.mean(dim=0), b-b.mean(dim=0)
    scale = (a.T @ a).norm() * (b.T @ b).norm()
    return ((a.T @ b).square().sum() / scale).item() if scale > 0 else None


@torch.no_grad()
def reconstruction(model, x):
    z = model.identity(x)
    e = torch.stack([head(x[:, side]) for side, head in enumerate(model.env)], dim=1)
    joint = torch.cat((z, e), dim=-1)
    prediction = model.decoder(joint)
    stats = {"test_mse": (prediction-x).square().mean().item(),
             "decoder_parameters": sum(p.numel() for p in model.decoder.parameters()),
             "test_linear_cka": linear_cka(z, e)}
    if isinstance(model.decoder, AdditiveDecoder):
        a, b = model.decoder.components(joint)
        assert torch.equal(prediction, a+b)
        stats["identity_component_rms"] = a.square().mean().sqrt().item()
        stats["environment_component_rms"] = b.square().mean().sqrt().item()
    return stats


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", required=True, choices=("weibo", "uil"))
    parser.add_argument("--hide-identity-platform-tag", action="store_true",
                        help="Run only the additive decoder; remove both explicit platform indicators from identity input")
    for arg in ("data", "previous", "out"):
        parser.add_argument("--" + arg, required=True, type=Path)
    args = parser.parse_args()
    if not torch.cuda.is_available():
        raise RuntimeError("Run on AutoDL with CUDA")
    device = torch.device("cuda")
    pairs = (load_pairs if args.dataset == "weibo" else load_uil)(args.data)[0]
    split = json.loads((args.previous / "splits.json").read_text())
    ref = json.loads((args.previous / "metrics.json").read_text())
    train, calibration, test = (split[n] for n in ("train","calibration","test"))
    keys = train + calibration + test
    assert len(keys) == len(set(keys)) and set(keys) == set(pairs)
    pools = {int(k): v for k,v in split["test_pools"].items()}
    assert set(pools) == set(test) and all(set(v) <= set(test) for v in pools.values())
    rules = [i for i, r in enumerate(RULE_NAMES) if ref["rules"][r]["selected"]]
    x = torch.zeros((max(keys)+1, 2, FEATURE_COUNT))
    for key, pair in pairs.items():
        x[key] = torch.stack([features(a, i) for i, a in enumerate(pair)])
    x = x.to(device)
    if args.hide_identity_platform_tag:
        for side in (0, 1):
            assert torch.all(x[keys, side, -2+side] == 1)
            assert torch.all(x[keys, side, -1-side] == 0)
    report = dict(dataset=args.dataset, device="cuda",
                  groups={name:len(split[name]) for name in ("train","calibration","test")},
                  rule_source="original weak-label calibration; no new seed-derived rules",
                  rules=[RULE_NAMES[i] for i in rules], identity_dimensions=16,
                  environment_dimensions=6, objective="reconstruction+weak-pair contrastive+symbolic consistency+optional MINE",
                  identity_platform_tag_visible=not args.hide_identity_platform_tag,
                  environment_platform_tag_visible=True, reconstruction_target_includes_platform_tag=True,
                  baselines={k:ref["metrics"][k] for k in ("nickname_avatar_baseline","fingerprint","soft_rules")},
                  raw_platform_probe=probe(x[..., :-2], train, calibration, test)[0],
                  runs={})
    args.out.parent.mkdir(parents=True,exist_ok=True)
    for seed in (19, 41):
        report["runs"][seed] = {}
        variants = ("additive",) if args.hide_identity_platform_tag else ("joint", "additive")
        for variant in variants:
            pair_report = {}
            identity_correct = {}
            for label, coefficient in (("with_mine", .1),("without_mine", 0)):
                model = fit(x, pairs, train, rules, device, coefficient, .3,
                            batch_size=ref.get("batch_size"), epochs=ref.get("epochs",120),
                            seed=seed, model_factory=partial(
                                model_with_decoder, variant=variant,
                                hide_identity_platform_tag=args.hide_identity_platform_tag,
                            ))
                stats = reconstruction(model, x[test])
                stats["platform_probe"] = {}
                for name, data in encode(model,x).items():
                    summary, correct = probe(data, train, calibration, test)
                    stats["platform_probe"][name] = summary
                    if name == "identity":
                        identity_correct[label] = correct
                stats["ranking"] = {label: evaluate(x,pairs,pools,model,rules,mode)[0]
                                    for label, mode in (("fingerprint","cosine"),("soft_rules","soft"))}
                pair_report[label] = stats
            pair_report["identity_accuracy_change"] = difference_interval(
                identity_correct["with_mine"], identity_correct["without_mine"])
            report["runs"][seed][variant] = pair_report
            tmp=args.out.with_suffix(".tmp")
            tmp.write_text(json.dumps(report,indent=2,allow_nan=False)+"\n")
            tmp.replace(args.out)
            print(args.dataset, seed, variant, [
                (k, round(v["platform_probe"]["identity"]["test_auc"],4),
                 round(v["ranking"]["soft_rules"]["top1"],4))
                for k,v in pair_report.items() if k in ("with_mine","without_mine")],flush=True)


if __name__ == "__main__":
    main()
