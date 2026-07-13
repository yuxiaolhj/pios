# GitHub Actions Observability Runbook（GitHub Actions 可观测性操作手册）

**Repository（仓库）：** `yuxiaolhj/pios`  
**Related tasks（关联任务）：** TASK-095, TASK-096

## Current observation（当前观察）

The repository has a valid `.github/workflows/ci.yml` with:

- `push` on `main`;
- `pull_request`;
- `workflow_dispatch` for manual execution.

The GitHub connector currently returns an empty workflow-run list for recent commits. This is not evidence that CI passed.

## Manual repository check（仓库侧检查）

In GitHub:

1. Open the repository **Actions** tab.
2. Open the **CI** workflow.
3. If GitHub shows **Enable workflow**, enable it.
4. Use **Run workflow** on `main` to start a manual run.
5. Wait for the run to finish and inspect `verify`.
6. Only a completed green run may satisfy the CI gate.

If the Actions tab is unavailable or no workflow appears, check repository Actions settings and whether the connected GitHub account has Actions read permission.

## Safety rule（安全规则）

Until a real green run is observable:

- do not mark CI as passed;
- do not enable PostgreSQL Provider;
- keep `PIOS_PERSISTENCE=memory`;
- keep `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY` fail-fast behavior.

