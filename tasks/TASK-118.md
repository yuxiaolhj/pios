# TASK-118：Real JWT/JWKS and PostgreSQL Integration Gates（真实 JWT/JWKS 与 PostgreSQL 集成闸门）

**Status（状态）：** Planned（规划中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-115、TASK-117

## Objective（目标）

在不改变默认 memory（内存）模式的前提下，为显式 PostgreSQL Provider 增加可重复的真实 JWT/JWKS 验证与数据库集成闸门。

## Scope（范围）

- 使用测试 JWKS issuer、audience 与签名密钥验证 JWT actor context（身份上下文）。
- 覆盖 Workspace/Project membership authorization（工作空间/项目成员授权）。
- 验证 PostgreSQL design handoff scoped reads/writes（设计交接范围读写）与 provider conformance（提供器符合性）。
- 保留配置缺失时 fail-fast（快速失败），禁止静默回退到 memory。

## Safety（安全）

- 不自动启用 PostgreSQL。
- 不接受客户端 actorId。
- 集成闸门通过前，不改变生产根模块默认 Provider。
