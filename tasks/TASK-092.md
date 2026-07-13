# TASK-092: Authenticated Handoff Context Propagation

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Depends on（依赖）：** TASK-089, TASK-091

## Objective（目标）

Carry verified PostgreSQL request context from the controller into the application boundary without changing the permissive memory development contract.

## Delivered（交付）

- Added optional `workspaceId`, `projectId`, and `actorId` application context fields.
- Controller now passes JWT `sub` and validated Workspace/Project scope in PostgreSQL mode.
- Memory adapter strips persistence-only context before calling the in-memory Store.
- Added authorization tests for context propagation and preserved memory-mode behavior.

## Safety rules（安全规则）

- Context is accepted only after existing JWT, Workspace, and Project checks pass.
- The client still cannot provide `actorId`; it is sourced from verified JWT `sub`.
- PostgreSQL remains unwired and fail-fast behind the existing Provider Gate.
- This task does not enable PostgreSQL or claim JWT/JWKS end-to-end readiness.

## Next step（下一步）

Complete the asynchronous application adapter for `DesignHandoffPort` after the real repository contract and integration fixtures are available.
