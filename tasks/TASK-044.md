# TASK-044 — Offline Reconnect Sync（离线重连同步）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-043, API Contract V1

## Outcome

The browser listens for network recovery and retries queued measurement commands up to three times.

## Rules

- successful response removes the command;
- HTTP 409 is treated as already accepted/idempotent;
- transient failures remain queued;
- retry count is bounded;
- the user receives a synchronization result.

## Next

Add explicit conflict review UI and offline photo upload queue.
