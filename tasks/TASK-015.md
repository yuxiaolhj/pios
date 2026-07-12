# TASK-015 — CI PostgreSQL Verification（CI PostgreSQL 验证）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-011, TASK-014

## Outcome

GitHub Actions now starts a PostgreSQL 16 service, applies migrations 0001 and 0002, and runs the PostgreSQL smoke test alongside typecheck and build.

## Safety

CI uses a disposable trust-authenticated service container only. No production credentials or persistent data are involved.

## Remaining

Provider conformance still requires end-to-end command tests and production identity context before PIOS_PERSISTENCE=postgres becomes the default.
