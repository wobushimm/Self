#!/usr/bin/env bash
# Run on the provisioned GPU instance in the uploaded code directory.
set -euo pipefail
cd -- "$(dirname -- "$0")"
python_bin="${AUTODL_PYTHON:-python}"
run_dir="results/autodl-$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$run_dir"

nvidia-smi | tee "$run_dir/gpu.txt"
"$python_bin" -c 'import torch; print(torch.__version__, torch.version.cuda); assert torch.cuda.is_available(), "CUDA unavailable"' | tee "$run_dir/torch.txt"
"$python_bin" -u experiment.py --device cuda --out "$run_dir/synthetic" | tee "$run_dir/synthetic.log"

if [[ -n "${QWEN_GGUF:-}" ]]; then
    "$python_bin" -u induce_rules.py --model "$QWEN_GGUF" --out "$run_dir/qwen"
    "$python_bin" -u experiment.py --device cuda --rules "$run_dir/qwen/rules.json" --out "$run_dir/qwen" | tee "$run_dir/qwen.log"
fi

if [[ -n "${DATA_ARCHIVE:-}" ]]; then
    "$python_bin" -u inspect_inputs.py --archive "$DATA_ARCHIVE" --out "$run_dir/input_status.json"
    "$python_bin" -u weak_baseline.py --data "$DATA_ARCHIVE/跨平台账号数据集_200组_20261123" --out "$run_dir/weibo_xhs_baseline.json"
fi
