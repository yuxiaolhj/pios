# TASK-017 — PostgreSQL Identity Context Guard（PostgreSQL 身份上下文守卫）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-014, API Contract V1

## Outcome

PostgreSQL mode now requires X-Workspace-Id and X-Actor-Id on every mutating request. Memory mode remains available for local development without identity infrastructure.

## Rules

- read-only requests do not require identity headers;
- missing identity context returns a safe business 400;
- no silent fallback to memory is introduced;
- the identity values will be replaced by authenticated claims when auth middleware is added.

## Next

Implement authenticated identity middleware and wire the PostgreSQL repository provider after conformance tests pass.
