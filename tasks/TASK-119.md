# TASK-119：Authorization Context Integration and PostgreSQL Scope Conformance（授权上下文接入与 PostgreSQL 范围符合性）

**Status（状态）：** Implemented，待 CI 核验（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-092、TASK-094、TASK-118

## Objective（目标）

把已验证的 JWT actor context 接入 Design Handoff（设计交接）请求边界，并用 PostgreSQL repository contract（仓储契约）验证 Workspace/Project scope（范围）始终由服务端约束。

## Implemented slice（已实现切片）

- 新增 Authorization Context Guard（授权上下文校验器）。
- 强制 JWT sub、Workspace membership 与 Project membership 检查。
- 返回服务端 actorId，忽略客户端同名字段。
- 增加越权、缺失身份和客户端 actorId 覆盖防护测试。
- 当前切片保持控制器路由不变，后续再接入真实请求管线。

## Scope（范围）

- 将验证后的 sub、Workspace membership、Project membership 映射到请求上下文。
- 覆盖跨 Workspace、跨 Project 读取拒绝，以及合法范围内读取成功。
- 验证客户端提交 actorId 不会覆盖 JWT sub。
- 保持 memory 默认模式与现有 API 路由兼容。

## Safety（安全）

- 不自动启用 PostgreSQL。
- 不把 JWT 验证器直接暴露为匿名请求旁路。
- 真实集成闸门通过前，Provider 继续保持显式选择与 fail-fast。
