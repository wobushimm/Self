# 协作规范

本文档规定智能家居软件组的 Git 协作流程。所有成员在修改代码前都应先阅读并遵守。

## 基本原则

- `main` 分支应始终保持稳定，不能直接提交未经测试的代码。
- 所有开发工作都应在功能分支上完成。
- 所有修改都应通过 Pull Request 合并到 `main`。
- Pull Request 合并前，应确保普通 CI 通过，并至少经过 1 名组员检查。
- AI Review 是辅助工具，不能替代人工理解和检查。

## 开发前准备

每次开始新任务前，先同步 `main`：

```powershell
git checkout main
git pull origin main
```

然后从 `main` 创建功能分支：

```powershell
git checkout -b feat/example-name
```

## 分支命名

分支名应清晰描述任务：

- `feat/xxx`：新功能开发
- `fix/xxx`：修复问题
- `docs/xxx`：文档修改
- `refactor/xxx`：代码重构
- `test/xxx`：测试相关
- `ci/xxx`：CI 或 GitHub Actions 配置
- `chore/xxx`：依赖、配置、目录整理等杂项维护

示例：

```text
feat/humidity-sensor
fix/image-upload-error
docs/api-update
ci/ai-review
```

## 本地提交前检查

提交前至少运行：

```powershell
python -m unittest discover -s tests
```

如果你使用项目虚拟环境：

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests
```

确认测试通过后再提交：

```powershell
git status
git add <修改的文件>
git commit -m "feat: add humidity sensor API"
```

提交信息建议使用：

- `feat: ...`
- `fix: ...`
- `docs: ...`
- `test: ...`
- `ci: ...`
- `refactor: ...`
- `chore: ...`

## 推送和 Pull Request

推送功能分支：

```powershell
git push -u origin feat/example-name
```

然后在 GitHub 创建 Pull Request。PR 中应说明：

- 本次修改的目的
- 主要修改内容
- 已经运行的测试
- 是否需要其他成员特别关注某些文件

## 代码检查和合并

合并前检查项：

- 普通 CI 通过。
- Pull Request 描述完整。
- 至少 1 名组员完成代码检查。
- 如果 AI Review 提出了问题，PR 发起人应说明是否已处理。

审核通过后，才可以合并到 `main`。

## 合并后清理

分支合并完成后，删除已经合并的远程功能分支，以保持仓库整洁。

如果本地仍保留旧分支，可以删除：

```powershell
git checkout main
git pull origin main
git branch -d feat/example-name
```

## GitHub 仓库建议设置

建议在 GitHub 仓库中开启 `main` 分支保护：

- Require a pull request before merging
- Require status checks to pass before merging
- Require branches to be up to date before merging
- Do not allow direct pushes to `main`

如果配置 DeepSeek AI Review，推荐在 GitHub 仓库的 `Settings -> Secrets and variables -> Actions -> Secrets` 中添加：

```text
DEEPSEEK_API_KEY
```

也可以使用通用名称：

```text
AI_REVIEW_API_KEY
```

可选在 `Settings -> Secrets and variables -> Actions -> Variables` 中添加：

```text
AI_REVIEW_BASE_URL=https://api.deepseek.com
AI_REVIEW_MODEL
```

未配置 `AI_REVIEW_BASE_URL` 时，会默认使用 `https://api.deepseek.com`。未配置 `AI_REVIEW_MODEL` 时，会默认使用 `deepseek-v4-pro`。未配置 API Key 时，AI Review 会自动跳过，普通测试 CI 不受影响。
