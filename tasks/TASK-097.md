# TASK-097: GitHub Actions Observability Runbook

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-095, TASK-096

## Objective（目标）

Document the remaining repository-side checks when GitHub Actions workflow runs are not observable through the connector.

## Delivered（交付）

- Added `docs/operations/github-actions-observability-runbook.md`.
- Recorded the current valid triggers, including manual `workflow_dispatch`.
- Defined the only acceptable CI gate: an observable green `verify` run.
- Documented the repository Actions enablement and permission checks.
- Preserved the rule that an empty run list is not a passing result.

## Safety（安全）

Until a real green Workflow Run is observed, PostgreSQL Provider remains blocked and `PIOS_PERSISTENCE=memory` remains the default.
