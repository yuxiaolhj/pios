# TASK-037 — Authenticated Asset Attribution（认证资产归属）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-036, TASK-019, TASK-020

## Outcome

Asset Version registration now receives actor identity from the validated JWT request context. X-Workspace-Id remains only a scope selector after workspace authorization has passed.

## Safety

The API no longer accepts a client-supplied actor ID for persistent asset attribution.

## Next

Add signed-token storage E2E tests and verify S3 HeadObject plus PostgreSQL registration together.
