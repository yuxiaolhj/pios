# TASK-025 — Database Readiness Probe（数据库就绪探针）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-024, PostgreSQL Provider Plan V1

## Outcome

In PostgreSQL mode, GET /api/v1/health/ready now executes SELECT 1 against the configured database and returns 503 when the database is unavailable.

Memory mode remains ready without opening a database connection.

## Safety

The readiness response exposes only service status and persistence mode, never connection strings or credentials.

## Next

Use this probe in deployment health checks after the PostgreSQL Provider integration is complete.
