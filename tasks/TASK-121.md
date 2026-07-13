# TASK-121：Design Handoff Controller Authorization Seam and E2E Gates（Design Handoff 控制器授权接缝与端到端闸门）

**Status（状态）：** Implemented，待 CI 核验（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-118、TASK-119、TASK-120

## Objective（目标）

将 TASK-120 的请求认证上下文解析器接入 Design Handoff 控制器边界，并用端到端闸门证明 PostgreSQL 模式下请求会失败关闭，memory 模式行为保持不变。

## Scope（范围）

- 为控制器增加可测试的 authorization seam（授权接缝），统一调用 request auth context resolver。
- PostgreSQL 模式缺失或无效 Bearer JWT 时拒绝请求，不静默回退到 memory。
- 服务端使用 JWT `sub` 与已验证 Workspace/Project 范围，忽略客户端提交的 actorId。
- 增加控制器单测与最小 e2e 覆盖；不改变默认 `PIOS_PERSISTENCE=memory`。
- 不在本任务中启用真实 PostgreSQL Provider；真实数据库 wiring 仍由独立闸门控制。

## Acceptance Gates（验收闸门）

- typecheck、build、API unit tests、e2e 全部通过。
- memory 模式现有测试保持通过。
- PostgreSQL 模式认证失败时返回明确错误，且不会调用写入端口。
- 通过 CI 后再更新状态文档为 Completed。
