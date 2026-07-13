# TASK-125：PostgreSQL Design Handoff Provider Wiring

**Status（状态）：** In progress（进行中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-115、TASK-117、TASK-123、TASK-124

## Objective

完成 Design Handoff PostgreSQL Provider 的正式应用层接线，同时保持 memory 为默认 Provider。

## Implemented slice

- 统一 Design Handoff 应用端口，使 memory 与 PostgreSQL Provider 都支持异步调用。
- 根模块根据显式 Provider 配置选择 memory 或 PostgreSQL。
- PostgreSQL 模式下按 Workspace 范围读取资料包，再执行 Project 授权。
- 缺少 PostgreSQL/JWT 配置时继续 fail-fast，不静默回退到 memory。

## Safety boundaries

- `PIOS_PERSISTENCE=memory` 仍是默认值。
- PostgreSQL 仅在显式配置 `PIOS_PERSISTENCE=postgres` 与 `PIOS_DESIGN_HANDOFF_PROVIDER=postgres` 时启用。
- actorId 继续来自服务端认证上下文，不接受客户端伪造。
- 原有 TASK-124（专用集成测试环境准备）保持不变。
