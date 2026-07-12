# PIOS Persistence Provider Switch Plan V1

**中文名称：PIOS 持久化 Provider 切换方案 V1**  
**Status（状态）：** Review（审核中）  
**Current Default（当前默认）：** memory  
**Target Default（目标默认）：** postgres after integration gates pass

## 1. Provider Contract（Provider 契约）

The application command layer must depend on a repository port, not on the in-memory or PostgreSQL implementation.

Required port operations:

- create Survey Activity;
- record Visit;
- create Package Version;
- submit Package Version;
- approve Package Version;
- Freeze Package Version;
- read and save idempotency records.

Each operation carries workspace ID, actor ID, correlation ID, and exact source/version references where applicable.

## 2. Switch Conditions（切换条件）

PostgreSQL becomes the default only when all conditions pass:

1. migrations 0001 and 0002 apply cleanly;
2. postgres smoke test passes;
3. command integration tests pass against a disposable database;
4. duplicate Freeze is idempotent;
5. reused Idempotency-Key with a different request is rejected;
6. frozen Package Version cannot be updated or deleted;
7. API returns the same business errors in both providers;
8. rollback to memory remains available through PIOS_PERSISTENCE=memory.

## 3. Configuration（配置）

- PIOS_PERSISTENCE=memory: local development without database;
- PIOS_PERSISTENCE=postgres: production-like persistence;
- DATABASE_URL: required only for postgres mode.

No provider may silently fall back from postgres to memory. Missing configuration must fail startup.

## 4. Identity Context（身份上下文）

Before production switch, authentication middleware must provide:

- workspace ID;
- actor ID;
- authorization scope;
- correlation ID.

The command layer must reject writes without these values.

## 5. Rollback（回滚）

Rollback is configuration-only:

1. stop the API;
2. set PIOS_PERSISTENCE=memory for local recovery only;
3. preserve PostgreSQL records;
4. investigate failed integration or production checks;
5. re-enable postgres only after the gate passes again.

Memory mode must never be used against real customer data.

## 6. Acceptance Checklist（接受清单）

- [x] Provider responsibilities and configuration are defined.
- [x] No silent fallback is allowed.
- [x] Integration gates are explicit.
- [x] Rollback behavior is explicit.
- [ ] Repository port is extracted from the current concrete service.
- [ ] PostgreSQL provider is wired through the port.
- [ ] End-to-end tests pass in postgres mode.
