# TASK-120：Authorization Guard Request Pipeline Integration（授权校验器请求管线接入）

**Status（状态）：** Implemented，待 CI 核验（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-092、TASK-118、TASK-119

## Objective（目标）

将已验证的 JWT/JWKS 与授权上下文校验器接入 Design Handoff 请求边界，确保生产写入使用服务端身份与范围，而不改变 memory 默认行为。

## Implemented slice（已实现切片）

- 新增 request auth context resolver（请求认证上下文解析器）。
- PostgreSQL 模式要求 Bearer JWT，调用 JWT/JWKS verifier（验证器）后执行 Workspace/Project 授权。
- Memory 模式跳过 JWT 验证并返回 undefined，保持现有本地路径。
- 增加缺失凭据、合法上下文和模式隔离测试。
- 当前不直接改动控制器路由，后续接入时复用该解析器。

## Guardrails（闸门）

- 仅在 PIOS_PERSISTENCE=postgres 时启用强制 JWT/JWKS 验证。
- memory 模式继续支持现有本地开发与测试请求。
- Workspace/Project scope 必须来自服务端验证后的 claims 与请求路径，不接受客户端 actorId。
- 缺失或无效身份必须快速失败，不静默降级。
- 先补控制器单测与 e2e，再考虑根模块正式切换。
