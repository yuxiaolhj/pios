# TASK-042 — PostgreSQL Measurement Persistence（PostgreSQL 尺寸持久化）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-041, Migration 0003, Authentication Boundary V1

## Outcome

Measurement records can be persisted to PostgreSQL with Visit scope, value, unit, method, confidence, and authenticated actor.

## Safety

PostgreSQL mode refuses to write a measurement without validated actor context. Memory mode remains available for local development.

## Next

Add offline capture queue and conflict reconciliation.
