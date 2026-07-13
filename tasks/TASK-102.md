# TASK-102: Measurement Offline Sync Callback

**Status（状态）：** Implemented（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #348

## Problem（问题）

`apps/web/app/visit/[visitId]/measurements/page.tsx` 仍把已经解析的离线同步结果数组当作 Promise，调用了不存在的 `.then()`；同时回调参数未声明类型，触发 TypeScript 隐式 `any` 错误。

## Fix（修复）

页面现在直接接收解析后的结果数组：

- 删除多余的 `.then()`；
- 为同步结果和过滤回调声明明确类型；
- 保持离线记录的失败提示与重试语义不变。

## Safety（安全）

不改变 `PIOS_PERSISTENCE=memory` 默认模式、PostgreSQL Provider Gate、授权边界或冻结版本规则。

## Verification（核验）

修复已提交，需重新运行真实 GitHub Actions CI；在运行通过前不标记 CI 绿灯。
