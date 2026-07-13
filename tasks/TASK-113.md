# TASK-113：Survey Freeze E2E Valid Snapshot（勘查冻结端到端有效快照）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Scope（范围）：** `apps/api/test/survey-freeze.e2e-spec.ts`

## Problem（问题）

CI #405 的端到端测试已启动，但测试创建的 Package Version（资料包版本）只有 `manifestHash`，默认快照为空。批准动作按冻结规则校验时正确阻断，返回 `MANIFEST_ITEMS_REQUIRED`，导致测试得到 500。

## Change（变更）

为端到端测试夹具补充最小有效 `sourceSnapshot`：

- 至少一个 `manifestItems` 项；
- 无未解决的阻塞异常。

## Safety（安全性）

保留“资料不完整不得批准/冻结”的业务规则，仅修复测试数据，不放宽生产校验。
