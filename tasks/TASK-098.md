# TASK-098: Actions Permissions Connector Limitation

**Status（状态）：** Completed（已完成，限制已确认）  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-096, TASK-097

## Verification（核验）

The GitHub connector does not support reading the repository Actions permissions endpoint. It only accepts repository contents URLs for `github_fetch`.

Therefore the connector cannot independently determine whether Actions are enabled or disabled.

## Consequence（结论）

- Workflow-run absence remains unverified as either repository disablement or connector visibility limitation.
- CI is not marked passed.
- No repository settings are changed by this task.
- PostgreSQL Provider Gate remains blocked.
- `PIOS_PERSISTENCE=memory` remains the default.

## Next safe action（下一安全动作）

A repository administrator must check the GitHub Actions tab/settings using the runbook. Once a real run is visible, inspect the `verify` job before changing Provider configuration.
