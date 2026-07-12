# TASK-045 — Offline Conflict Review UI（离线冲突审核界面）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-044

## Outcome

A dedicated page lists pending offline commands, supports manual synchronization, refresh, and deletion of commands that should not be submitted.

## Safety

Pending commands are clearly labeled as unconfirmed. Manual deletion is explicit and local; it does not claim that the server record was deleted.

## Next

Add offline photo queue support and richer conflict comparison.
