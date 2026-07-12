# TASK-010 — Durable Idempotency Replay（持久化幂等重放）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-009, PostgreSQL Idempotency Store

## Outcome

When PIOS_PERSISTENCE=postgres, mutating API requests with workspace, actor, and Idempotency-Key headers are hashed, replayed from PostgreSQL when repeated, and rejected when the same key is reused with a different payload.

## Modes

- memory: guard validation only; no database connection;
- postgres: guard plus durable idempotency interceptor and response replay.

## Required Headers for Durable Mode

- Idempotency-Key;
- X-Workspace-Id;
- X-Actor-Id.

## Next

Add integration tests with PostgreSQL, then wire the production Repository provider behind the same persistence mode.
