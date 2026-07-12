# TASK-020 — Workspace Authorization（工作空间授权）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-019, Authentication Boundary V1

## Outcome

PostgreSQL mode now checks the requested X-Workspace-Id against workspace memberships in the validated JWT claims.

## Rules

- missing membership returns 403;
- client headers do not create membership;
- read-only requests remain available for later resource-level policies;
- memory mode bypasses this production authorization guard;
- cross-workspace access is denied before command execution.

## Remaining

Add role/action permissions and automated tests using signed test tokens before enabling PostgreSQL as the default provider.
