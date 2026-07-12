# TASK-036 — Asset Persistence Wiring（资产持久化接线）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-035, Authentication Boundary V1

## Outcome

Storage registration now uses the PostgreSQL Asset Repository in postgres mode and keeps an in-memory result in memory mode.

## Safety

If postgres mode lacks verified workspace or actor context, registration fails with IDENTITY_CONTEXT_REQUIRED. Client headers are not accepted as identity proof; the production auth and authorization guards must run first.

## Next

Connect validated JWT claims to the storage command context and add object-storage integration tests.
