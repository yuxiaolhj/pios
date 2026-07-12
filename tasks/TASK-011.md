# TASK-011 — PostgreSQL Integration Smoke Test（PostgreSQL 集成冒烟测试）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-010, Migrations 0001 and 0002

## Outcome

A runnable smoke test verifies that the PostgreSQL environment contains the MVP survey/freeze tables, the freeze immutability trigger, and the durable idempotency table.

## Run

Set DATABASE_URL, apply migrations 0001 and 0002, then run:

```bash
node apps/api/scripts/postgres-smoke.mjs
```

Exit code 2 means DATABASE_URL was not supplied. Any missing migration object exits non-zero.

## Boundary

This verifies database readiness only. It does not claim full API integration coverage or production provider switching.

## Next

Wire the PostgreSQL Repository as the production provider behind PIOS_PERSISTENCE=postgres, then add end-to-end command tests.
