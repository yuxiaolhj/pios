# TASK-009 — Idempotency-Key Command Gate（幂等键命令入口）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-008, API Contract V1

## Outcome（成果）

All mutating API requests now pass through a global guard that requires an Idempotency-Key header. Read-only requests remain unaffected.

## Validation

- missing key returns a business-safe 400 error;
- keys shorter than 8 or longer than 200 characters are rejected;
- GET, HEAD, and OPTIONS requests do not require the header;
- durable replay and request-hash comparison remain delegated to the PostgreSQL Idempotency Store.

## Next

Wire the guard to a command interceptor that reads and writes the durable idempotency record, then run PostgreSQL integration tests.
