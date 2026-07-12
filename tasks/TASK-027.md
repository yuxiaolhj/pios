# TASK-027 — No Silent Provider Fallback（禁止静默 Provider 回退）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-026, Persistence Provider Switch Plan V1

## Outcome

The Nest module now refuses to start the Survey Freeze command provider when PIOS_PERSISTENCE=postgres but the PostgreSQL implementation has not been wired.

## Safety Rule

PostgreSQL mode fails with POSTGRES_PROVIDER_NOT_READY instead of silently executing customer commands against memory.

## Next

Replace the intentional startup failure with the fully conformant PostgreSQL Provider only after all production readiness gates pass.
