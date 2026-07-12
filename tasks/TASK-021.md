# TASK-021 — Command Permission Guard（命令权限守卫）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-020, Authentication Boundary V1

## Outcome

PostgreSQL mode now maps mutating routes to JWT permissions, including:

- survey:write;
- package:write;
- package:approve;
- package:freeze;
- design:confirm;
- decision:record;
- change:request;
- project:write.

Missing permission returns 403 before command execution.

## Remaining

Add signed-token tests for permitted and denied actions, then complete PostgreSQL Provider conformance.
