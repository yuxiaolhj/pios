# TASK-120：Authorization Guard Request Pipeline Integration（授权校验器请求管线接入）

**Status（状态）：** Planned（规划中）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-092、TASK-118、TASK-119

## Objective（目标）

将已验证的 JWT/JWKS 与授权上下文校验器接入 Design Handoff 请求边界，确保生产写入使用服务端身份与范围，而不改变 memory 默认行为。

## Guardrails（闸门）

- 仅在 PIOS_PERSISTENCE=postgres 时启用强制 JWT/JWKS 验证。
- memory 模式继续支持现有本地开发与测试请求。
- Workspace/Project scope 必须来自服务端验证后的 claims 与请求路径，不接受客户端 actorId。
- 缺失或无效身份必须快速失败，不静默降级。
- 先补控制器单测与 e2e，再考虑根模块正式切换。
