# TASK-101: Outbox Sync Callback Type

**Status（状态）：** Pending（待补充源码后完成）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #335

## Current result（当前结果）

API typecheck now passes. The only remaining compile errors are two identical callback type errors in:

```text
apps/web/src/lib/outbox-sync.ts
```

The callback currently appears to accept `Promise<OutboxResult[]>`, while the Promise continuation supplies `OutboxResult[]`.

## Required fix（需要修复）

The callback contract must use the resolved result array:

```ts
type OutboxResult = {
  id: string;
  status: 'synced' | 'failed';
};

type OnSyncComplete = (results: OutboxResult[]) => void;
```

The exact file cannot currently be read through the connected GitHub file endpoint, so no unverified rewrite is being applied.

## Safety（安全）

This is a Web type-only fix. It does not change persistence mode, PostgreSQL Provider Gate, or server-side authorization.
