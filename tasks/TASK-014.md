# TASK-014 — PostgreSQL Provider Conformance（PostgreSQL Provider 一致性实现）

**Status（状态）：** In Progress（进行中）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-013, TASK-011, Provider Conformance Checklist V1

## Blocker（当前阻塞）

The PostgreSQL implementation does not yet conform to the application port for all commands and identity context.

Missing alignment:

- workspace and actor context on every mutation;
- submit and approve methods with the same contract;
- durable idempotency behavior at command boundary;
- equivalent business error mapping;
- end-to-end tests proving parity with memory mode.

## Safe Boundary（安全边界）

Keep memory as the default provider. Do not silently substitute memory when postgres mode is requested. Do not mark the provider switch complete until the conformance checklist and disposable PostgreSQL tests pass.

## Completion Criteria（完成条件）

- both providers implement the same port;
- provider selected by PIOS_PERSISTENCE;
- missing DATABASE_URL fails startup;
- all command integration tests pass;
- rollback to memory remains explicit and local-only.
