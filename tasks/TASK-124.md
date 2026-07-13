# TASK-124：专用集成测试环境准备（Dedicated Integration Test Environment）

**Status（状态）：** In progress（进行中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-123

## Objective（目标）

准备一套每次 CI 运行时创建、运行结束后销毁，并与生产完全隔离的 PostgreSQL 与 JWT/JWKS 测试环境，供 TASK-123 使用。

## Implementation

- GitHub Actions 使用临时 PostgreSQL 16 service container；
- CI 启动临时本地 JWKS endpoint，生成一次性 RSA 公钥；
- `AUTH_JWKS_URL`、`AUTH_ISSUER`、`AUTH_AUDIENCE` 通过本次运行的环境注入，不进入仓库或生产配置；
- CI 在测试前检查配置完整性，并实际请求 JWKS endpoint；
- 缺少任一配置时直接失败，不再跳过校验。

## Guardrails（安全边界）

- 禁止使用生产数据库、生产 JWKS 或生产令牌；
- Secrets 只注入 CI 运行环境，不提交到仓库；
- 配置不完整时保持 Provider 阻断；
- 本环境只服务于 CI，运行结束后由 runner 回收。

## Validation

- `pnpm typecheck`
- `pnpm build`
- API unit/integration tests
- API E2E tests
- PostgreSQL migrations
- PostgreSQL smoke test
- ephemeral JWKS endpoint reachability check