# Collaboration CI AI Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add team collaboration rules, Pull Request guidance, normal CI, and optional AI review for Pull Requests.

**Architecture:** Keep human-readable collaboration rules in Markdown documents. Use GitHub Actions for automated unit tests and a separate optional AI review job that calls an OpenAI-compatible Chat Completions API when an AI review API key is configured.

**Tech Stack:** GitHub Actions, Python standard library, OpenAI-compatible HTTPS API, unittest.

---

### Task 1: AI Review Script

**Files:**
- Create: `tests/test_ai_review.py`
- Create: `scripts/__init__.py`
- Create: `scripts/ai_review.py`

- [ ] Write tests for diff truncation, response text extraction, and prompt construction.
- [ ] Run tests and confirm they fail because `scripts.ai_review` does not exist.
- [ ] Implement `scripts/ai_review.py` using only Python standard library HTTP calls.
- [ ] Run tests and confirm they pass.

### Task 2: Collaboration Documents

**Files:**
- Create: `CONTRIBUTING.md`
- Create: `.github/pull_request_template.md`

- [ ] Add branch naming, local workflow, PR workflow, review expectations, merge cleanup, and contribution log requirements.
- [ ] Add a PR template requiring purpose, changes, tests, documentation checks, and AI review notes.

### Task 3: GitHub Actions Workflow

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] Add a required `test` job for dependency installation and `python -m unittest discover -s tests`.
- [ ] Add an optional `ai-review` job for Pull Requests.
- [ ] Make the AI job skip cleanly when the AI review API key is not configured.
- [ ] Use `GH_TOKEN` and `gh pr comment` to publish `ai_review.md` on Pull Requests.

### Task 4: Verification

**Files:**
- Modify: none expected after implementation.

- [ ] Run `python -m unittest discover -s tests`.
- [ ] Run `python scripts/ai_review.py --help`.
- [ ] Inspect `git diff --stat`.
