# ADR-006 — Design Handoff Provider Gate（设计交接 Provider 安全门）

**Status（状态）：** Accepted for MVP（MVP 已接受）  
**Date（日期）：** 2026-07-13  
**Decision Owners（决策人）：** Product Owner / Architecture Owner

## Context（背景）

PIOS 当前同时保留开发期 memory Store 和 PostgreSQL adapter。Design Handoff 包含客户受保护内容、冻结来源版本、Workspace/Project scope 与审计身份，不能因配置错误而静默落入错误存储。

## Decision（决策）

1. `memory` 是默认 Provider，适用于本地开发和尚未完成生产就绪验证的环境。
2. PostgreSQL 必须显式配置：
   - `PIOS_PERSISTENCE=postgres`
   - `PIOS_DESIGN_HANDOFF_PROVIDER=postgres`
3. PostgreSQL 模式必须具备 `DATABASE_URL`、`AUTH_JWKS_URL`、`AUTH_ISSUER`、`AUTH_AUDIENCE`。
4. 如果真实 Provider wiring 未完成，模块启动必须阻断并返回 `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY`。
5. 禁止从 PostgreSQL 静默 fallback 到 memory；错误配置必须失败可见。
6. 客户原始内容、冻结版本和审计身份规则不因 Provider 改变。

## Consequences（影响）

### Positive（正面）

- 避免数据写入错误存储。
- 避免未授权或未审计的生产运行。
- Provider 替换不会改变业务事实和版本身份。

### Trade-off（代价）

- PostgreSQL Provider 在完成授权、集成测试和生产就绪审查前不可启用。
- 本地开发继续使用 memory，需通过 smoke/integration test 验证 PostgreSQL。

## Revisit Conditions（复审条件）

只有在 JWT/JWKS、Workspace/Project authorization、PostgreSQL isolation、migration、backup/restore、Provider conformance 和 CI 全部通过后，才可复审是否启用 PostgreSQL。
