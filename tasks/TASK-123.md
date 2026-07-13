# TASK-123：Real Environment JWT/JWKS + PostgreSQL Integration Verification（真实环境 JWT/JWKS + PostgreSQL 集成核验）

**Status（状态）：** Blocked：等待专用测试环境配置（阻塞：等待专用测试环境配置）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-118、TASK-122

## Objective（目标）

在具备明确配置与隔离数据库的环境中，验证 JWT/JWKS 验证、Workspace/Project 授权、PostgreSQL Provider wiring 与迁移/隔离约束能够共同工作。

## Safety boundary（安全边界）

- 仅使用专用测试数据库与测试 JWKS，不接触生产数据。
- 不修改 `PIOS_PERSISTENCE=memory` 默认值。
- 不在没有配置审查和集成夹具时启用 PostgreSQL。
- CI 先运行脱离真实凭据的静态与单元闸门；真实环境核验需由仓库管理员提供安全的测试配置。

## Acceptance gates（验收闸门）

- 真实签发 JWT 能通过 JWKS 验证并映射到服务端 actor context。
- 未授权 Workspace/Project 请求被拒绝。
- PostgreSQL 迁移、约束、隔离冒烟测试通过。
- 失败时不静默回退到 memory。
