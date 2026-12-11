from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any
from urllib import error, request


DEFAULT_BASE_URL = "https://api.deepseek.com"
DEFAULT_MODEL = "deepseek-v4-pro"
DEFAULT_MAX_DIFF_CHARS = 60000


def truncate_diff(diff_text: str, max_chars: int = DEFAULT_MAX_DIFF_CHARS) -> str:
    if len(diff_text) <= max_chars:
        return diff_text
    omitted = len(diff_text) - max_chars
    return (
        diff_text[:max_chars]
        + "\n\n[The diff was truncated for AI review. "
        + f"{omitted} characters were omitted.]\n"
    )


def build_review_prompt(diff_text: str) -> str:
    return f"""你是一个谨慎的软件工程代码审查助手。请审查下面这个智能家居课程项目的 Pull Request diff。

项目背景：
- 后端使用 FastAPI。
- 数据库使用 SQLite。
- 前端是静态 HTML/CSS/JavaScript。
- 项目用于第一阶段 demo，重点是接口稳定、可演示、便于小组协作。

请重点检查：
1. 潜在 bug 或运行时错误。
2. API 请求/响应格式是否可能破坏前端或硬件模拟器。
3. 数据库读写、路径、文件上传是否有明显风险。
4. 是否缺少必要测试。
5. 是否需要同步更新 README 或 docs/api.md。
6. 是否存在泄露密钥、个人隐私或危险操作的风险。

输出要求：
- 使用中文。
- 先给出总体结论。
- 如有问题，按 P1/P2/P3 严重程度列出。
- 每条问题尽量说明影响、涉及文件或代码片段、建议改法。
- 如果没有明显问题，也要说明仍建议人工重点看哪些地方。

PR diff：
```diff
{diff_text}
```
"""


def extract_response_text(payload: dict[str, Any]) -> str:
    choices = payload.get("choices")
    if isinstance(choices, list) and choices:
        first_choice = choices[0]
        if isinstance(first_choice, dict):
            message = first_choice.get("message", {})
            if isinstance(message, dict):
                content = message.get("content")
                if isinstance(content, str) and content.strip():
                    return content.strip()

    output_text = payload.get("output_text")
    if isinstance(output_text, str) and output_text.strip():
        return output_text.strip()

    parts: list[str] = []
    for item in payload.get("output", []):
        if not isinstance(item, dict):
            continue
        for content in item.get("content", []):
            if not isinstance(content, dict):
                continue
            text = content.get("text")
            if isinstance(text, str) and text.strip():
                parts.append(text.strip())
    return "\n".join(parts).strip()


def format_openai_error(status_code: int, payload: dict[str, Any] | str) -> str:
    if isinstance(payload, dict):
        error_body = payload.get("error", {})
        error_code = error_body.get("code") or "unknown_error"
        error_type = error_body.get("type") or "unknown_type"
        return f"AI Review API HTTP {status_code}: {error_type} / {error_code}"
    return f"AI Review API HTTP {status_code}: request failed"


def build_chat_completions_url(base_url: str) -> str:
    return base_url.rstrip("/") + "/chat/completions"


def build_chat_completions_body(model: str, prompt: str) -> dict[str, Any]:
    return {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": "You are a code reviewer. Return concise, actionable review feedback in Chinese.",
            },
            {"role": "user", "content": prompt},
        ],
        "stream": False,
    }


def call_openai_review(api_key: str, model: str, prompt: str, base_url: str) -> str:
    body = build_chat_completions_body(model, prompt)
    data = json.dumps(body).encode("utf-8")
    req = request.Request(
        build_chat_completions_url(base_url),
        data=data,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with request.urlopen(req, timeout=90) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        try:
            payload = json.loads(detail)
        except json.JSONDecodeError:
            payload = detail
        raise RuntimeError(format_openai_error(exc.code, payload)) from exc
    except error.URLError as exc:
        raise RuntimeError(f"AI Review API request failed: {exc.reason}") from exc

    text = extract_response_text(payload)
    if not text:
        raise RuntimeError("AI Review API returned no review text")
    return text


def markdown_skip_message(reason: str) -> str:
    return f"""## AI Review skipped

{reason}

普通 CI 测试仍然会运行。配置 `AI_REVIEW_API_KEY` 或 `DEEPSEEK_API_KEY` 后，Pull Request 会自动收到 AI Review 评论。
"""


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate an AI code review from a Pull Request diff.")
    parser.add_argument("--diff-file", default="pr.diff", help="Path to the git diff file.")
    parser.add_argument("--out-file", default="ai_review.md", help="Where to write the review markdown.")
    parser.add_argument("--model", default=os.getenv("AI_REVIEW_MODEL", DEFAULT_MODEL))
    parser.add_argument("--base-url", default=os.getenv("AI_REVIEW_BASE_URL", DEFAULT_BASE_URL))
    parser.add_argument("--max-diff-chars", type=int, default=DEFAULT_MAX_DIFF_CHARS)
    parser.add_argument(
        "--fail-on-api-error",
        action="store_true",
        help="Exit non-zero if the AI review API call fails.",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv or sys.argv[1:])
    diff_path = Path(args.diff_file)
    out_path = Path(args.out_file)

    if not diff_path.exists():
        write_text(out_path, markdown_skip_message(f"找不到 diff 文件：`{diff_path}`。"))
        return 0

    diff_text = diff_path.read_text(encoding="utf-8", errors="replace").strip()
    if not diff_text:
        write_text(out_path, markdown_skip_message("本次 Pull Request 没有可审查的 diff。"))
        return 0

    api_key = (
        os.getenv("AI_REVIEW_API_KEY", "").strip()
        or os.getenv("DEEPSEEK_API_KEY", "").strip()
        or os.getenv("OPENAI_API_KEY", "").strip()
    )
    if not api_key:
        write_text(out_path, markdown_skip_message("仓库还没有配置 `AI_REVIEW_API_KEY` 或 `DEEPSEEK_API_KEY`。"))
        return 0

    prompt = build_review_prompt(truncate_diff(diff_text, args.max_diff_chars))
    try:
        review = call_openai_review(api_key, args.model, prompt, args.base_url)
    except RuntimeError as exc:
        message = f"## AI Review failed\n\n{exc}\n"
        write_text(out_path, message)
        return 1 if args.fail_on_api_error else 0

    write_text(out_path, "## AI Review\n\n" + review.strip() + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
