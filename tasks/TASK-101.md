# TASK-101: Outbox Sync Callback Type

**Status（状态）：** Completed（已完成）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #335、CI #344

## Result（结果）

API typecheck 已通过。Web 端离线同步监听器曾有两类 TypeScript 问题：

- 回调参数被推断为 `any`；
- 同步结果已经是数组，却继续调用 `.then()`。

现已在以下文件统一修复：

- `apps/web/lib/offline-photo-sync.ts`
- `apps/web/lib/offline-sync.ts`

监听器现在使用显式 `Offline*SyncResult` 类型，并在异步处理器中先 `await` 同步结果，再通过可选回调传递解析后的数组。

## Safety（安全）

这是 Web 端类型与异步调用修复，不改变：

- `PIOS_PERSISTENCE=memory` 默认模式；
- PostgreSQL Provider Gate；
- 服务端授权与 Workspace/Project 范围校验；
- 离线记录幂等、重试与失败状态语义。

## Verification（核验）

修复已提交，需重新运行真实 GitHub Actions CI。CI 在实际运行成功前仍不标记为绿灯。
