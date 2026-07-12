# TASK-013 — Repository Port Extraction（仓储端口提取）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-012, Domain Model V1

## Outcome

The Survey → Package Version → Freeze application service now depends on the SurveyFreezePort abstraction instead of the in-memory repository class.

## Delivered

- explicit repository port;
- memory adapter implements the port;
- Nest provider token;
- service/controller behavior remains unchanged;
- provider replacement can occur without changing command logic.

## Remaining

The PostgreSQL adapter still needs a thin conformance wrapper for the same port signature before it can become the production provider.

## Next

Add that conformance wrapper, select the provider by PIOS_PERSISTENCE, and run end-to-end tests.
