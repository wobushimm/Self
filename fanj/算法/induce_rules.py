"""Induce rule families from source histories using the installed Qwen3 GGUF."""

import hashlib
import argparse
import json
import random
from pathlib import Path

from experiment import LIMITS, ROOT, RULES, profiles, signals


def gguf_response(path, prompt):
    from llama_cpp import Llama

    with path.open("rb") as stream:
        digest = hashlib.file_digest(stream, "sha256").hexdigest()
    model = Llama(
        model_path=str(path),
        n_ctx=2048,
        n_threads=4,
        n_batch=128,
        n_gpu_layers=-1,
        verbose=False,
        seed=19,
    )
    result = model.create_chat_completion(
        messages=[{"role": "user", "content": prompt}],
        response_format={
            "type": "json_object",
            "schema": {
                "type": "object",
                "properties": {
                    "rules": {
                        "type": "array",
                        "items": {"type": "string", "enum": list(RULES)},
                        "minItems": 1,
                        "maxItems": 3,
                    },
                    "evidence": {"type": "string"},
                },
                "required": ["rules", "evidence"],
                "additionalProperties": False,
            },
        },
        temperature=0,
        max_tokens=300,
    )
    return result["choices"][0]["message"]["content"], {"sha256": digest}


def transformers_response(repo, prompt):
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    if not torch.cuda.is_available():
        raise RuntimeError("Qwen inference requires CUDA on the AutoDL instance")
    tokenizer = AutoTokenizer.from_pretrained(repo)
    model = AutoModelForCausalLM.from_pretrained(repo, torch_dtype=torch.bfloat16).to(
        "cuda"
    )
    chat = tokenizer.apply_chat_template(
        [{"role": "user", "content": prompt}],
        tokenize=False,
        add_generation_prompt=True,
        enable_thinking=False,
    )
    batch = tokenizer(chat, return_tensors="pt").to("cuda")
    with torch.inference_mode():
        generated = model.generate(**batch, max_new_tokens=256, do_sample=False)
    output = tokenizer.decode(
        generated[0, batch.input_ids.shape[1] :], skip_special_tokens=True
    )
    return output, {
        "repo": repo,
        "revision": getattr(model.config, "_commit_hash", None),
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, default=ROOT / "results" / "qwen")
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--model", type=Path, default=ROOT / ".runtime/qwen3-0.6b.gguf")
    source.add_argument("--repo")
    args = parser.parse_args()
    data = profiles(8, random.Random(11))
    evidence = {rule: {"matches": 0, "observed": 0} for rule in RULES}
    for record in data:
        for snapshot in record["history"]:
            for rule, similarity in signals(record["seed"], snapshot).items():
                if similarity is not None:
                    evidence[rule]["observed"] += 1
                    evidence[rule]["matches"] += similarity >= LIMITS[rule]
    prompt = (
        "Choose candidate rule families for synthetic account matching. "
        "The counts below compare each source account with four snapshots of the same account. "
        "For each selected family, at least half the observed comparisons must match. "
        "Use only the exact family names in the table. "
        'Output a JSON object in this format: {"rules":["name_stem"],"evidence":"observed counts"}. '
        "The example is format only. The rules array must contain strings. "
        "Use the table values in the short evidence string. "
        "Counts: " + json.dumps(evidence)
    )
    if args.repo:
        response, provenance = transformers_response(args.repo, prompt)
    else:
        response, provenance = gguf_response(args.model, prompt)
    args.out.mkdir(exist_ok=True, parents=True)
    (args.out / "raw_response.txt").write_text(response)
    response = response.strip()
    if response.startswith("```"):
        response = response.split("\n", 1)[1].rsplit("```", 1)[0]
    obj = json.loads(response)
    selected = obj["rules"]
    if (
        not isinstance(selected, list)
        or not selected
        or any(k not in RULES for k in selected)
    ):
        raise ValueError(response)
    args.out.mkdir(exist_ok=True, parents=True)
    (args.out / "rules.json").write_text(json.dumps(list(dict.fromkeys(selected))))
    (args.out / "induction.json").write_text(
        json.dumps(dict(model=provenance, prompt=prompt, response=obj), indent=2)
    )


if __name__ == "__main__":
    main()
