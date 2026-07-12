# PIOS Production Readiness V1

**中文名称：PIOS 生产就绪清单 V1**  
**Status（状态）：** Review（审核中）

## Completed Foundations（已完成基础）

- Architecture Baseline V1.1;
- Product Bible V1;
- Business Dictionary V1.1;
- Domain Model V1;
- Workflow Specification V1;
- Database Design V1;
- API Contract V1;
- PostgreSQL migrations 0001 and 0002;
- Survey → Package Version → Freeze API slice;
- durable idempotency store and replay interceptor;
- JWT/JWKS authentication guard;
- Workspace and command permission guards;
- liveness and database readiness checks;
- CI typecheck, build, E2E, migration, and PostgreSQL smoke steps.

## Blocking Gates（阻断门槛）

- [ ] PostgreSQL adapter fully conforms to SurveyFreezePort;
- [ ] provider selected by PIOS_PERSISTENCE;
- [ ] authenticated workspace and actor claims reach the command layer;
- [ ] signed-token integration tests pass;
- [ ] cross-workspace authorization tests pass against PostgreSQL;
- [ ] idempotency replay is tested against PostgreSQL;
- [ ] audit and outbox behavior is tested transactionally;
- [ ] deployment secret manager is configured;
- [ ] rollback drill is completed.

## Release Rule（发布规则）

Do not mark PostgreSQL as the production default until every blocking gate is checked. Keep memory mode for local development only; never use it for real customer data.

## Next Implementation Slice（下一实现切片）

Extract the final PostgreSQL adapter conformance wrapper, wire the provider factory, and add disposable PostgreSQL command integration tests.
