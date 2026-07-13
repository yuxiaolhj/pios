# TASK-124：专用集成测试环境准备（Dedicated Integration Test Environment）

**Status（状态）：** Planned（规划中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-123

## Objective（目标）

准备一套可回收、与生产隔离的 PostgreSQL 与 JWT/JWKS 测试配置，供 TASK-123 使用。

## Required inputs（所需输入）

- 测试 PostgreSQL 实例与临时数据库 URL；
- 测试身份签发方及 JWKS URL；
- 测试 issuer 与 audience；
- CI Secret 名称、轮换与清理责任人。

## Guardrails（安全边界）

- 禁止使用生产数据库、生产 JWKS 或生产令牌；
- Secrets 只注入 CI 运行环境，不提交到仓库；
- 配置不完整时保持 Provider 阻断；
- 环境准备完成后再运行 TASK-123 集成核验。
