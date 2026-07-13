# TASK-122：Real JWT/JWKS and PostgreSQL Provider Conformance Gates（真实 JWT/JWKS 与 PostgreSQL Provider Conformance 闸门）

**Status（状态）：** Implemented，待 CI 核验（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-118、TASK-117、TASK-121

## Objective（目标）

为显式 PostgreSQL Design Handoff Provider 建立可重复的符合性闸门：默认 memory 安全、PostgreSQL 配置缺失时失败关闭、完整配置时才允许选择 PostgreSQL。

## Implemented slice（已实现切片）

- 新增 provider conformance tests（Provider 符合性测试）。
- 验证 memory 默认路径与显式 PostgreSQL 路径隔离。
- 验证 `DATABASE_URL`、`AUTH_JWKS_URL`、`AUTH_ISSUER`、`AUTH_AUDIENCE` 任一缺失都会阻断 PostgreSQL Provider。
- 验证完整配置不会静默降级到 memory。

## Guardrails（闸门）

- 不改变 `PIOS_PERSISTENCE=memory` 默认值。
- 测试不连接真实生产数据库，不写入客户内容。
- 真实远端 JWKS 与 PostgreSQL 集成仍需在部署环境中单独核验。
