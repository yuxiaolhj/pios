# TASK-103: Next.js Async Route Params

**Status（状态）：** Implemented（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #353

## Problem（问题）

Next.js build 在 `apps/web/app/packages/[packageId]/amend/page.tsx` 失败。当前 Next.js 版本要求动态路由 Client Page 接收 Promise 参数，但页面仍声明为同步对象。

## Fix（修复）

- 将 `params` 类型改为 `Promise<{ packageId: string }>`；
- 使用 React `use(params)` 解包路由参数；
- 保持修订预览、版本创建和认证身份约束不变。

## Safety（安全）

不改变冻结版本不可变规则、`PIOS_PERSISTENCE=memory` 默认模式、Provider Gate 或服务端授权边界。

## Verification（核验）

修复已提交，需重新运行真实 GitHub Actions CI；运行通过前不标记 CI 绿灯。
