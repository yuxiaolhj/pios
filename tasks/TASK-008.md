# TASK-008 — Durable Idempotency（持久化幂等）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-007, API Contract V1, Database Design V1

## Outcome（成果）

A durable PostgreSQL idempotency table and storage adapter are defined for mutation commands.

## Guarantees

- idempotency is scoped by workspace, actor, and client key;
- request hash can detect reuse of a key with a different payload;
- original response status and body can be replayed;
- database uniqueness prevents duplicate command records;
- no credentials are committed.

## Current Boundary

The storage adapter is ready for integration into command handlers. The API remains in explicit development mode until the PostgreSQL provider switch and integration tests are completed.

## Next

Wire Idempotency-Key handling into the command pipeline, switch the provider behind an environment flag, and run PostgreSQL integration tests.
