# TASK-101: Outbox Sync Callback Type

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #335

## Result（结果）

API typecheck 已通过。Web 端两个离线同步监听器此前将 Promise 类型误用为回调参数类型，导致 CI TypeScript 编译失败：

- `apps/web/lib/offline-photo-sync.ts`
- `apps/web/lib/offline-sync.ts`

两处现已统一使用 `Awaited<ReturnType<typeof sync...>>`，确保 `.then()` 回调接收解析后的结果数组，而不是 Promise。

## Safety（安全）

这是 Web 端类型修复，不改变：

- `PIOS_PERSISTENCE=memory` 默认模式；
- PostgreSQL Provider Gate；
- 服务端授权与 Workspace/Project 范围校验；
- 离线记录幂等与失败状态语义。

## Verification（核验）

代码修复已提交，下一步是重新运行真实 GitHub Actions CI。尚未以本任务文档宣称 CI 绿灯。
