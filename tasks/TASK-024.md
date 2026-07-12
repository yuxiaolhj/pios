# TASK-024 — Health and Readiness Checks（健康与就绪检查）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-000, Persistence Provider Switch Plan V1

## Outcome

The API exposes:

- GET /api/v1/health for process liveness;
- GET /api/v1/health/ready for configuration readiness.

Readiness validates PostgreSQL configuration without exposing credentials or connection details.

## Next

Add a database connectivity probe when the PostgreSQL provider is wired as the production repository.
