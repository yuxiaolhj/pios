# TASK-106: Next.js Project Design Package Route Params

**Status（状态）：** Implemented（已实现，待 CI 核验）  
**Date（日期）：** 2026-07-13  
**Evidence（依据）：** CI #368

## Problem（问题）

Next.js build 在 `apps/web/app/projects/[projectId]/design-packages/page.tsx` 失败。动态路由 Client Page 仍将 `params` 声明为同步对象，Next.js 15 要求使用 Promise 参数。

## Fix（修复）

- 将 `params` 类型改为 `Promise<{ projectId: string }>`；
- 使用 React `use(params)` 解包路由参数；
- 保持 Design Package 与 AI Design Brief 创建逻辑不变。

## Safety（安全）

不改变客户受保护内容、冻结版本不可变规则、`PIOS_PERSISTENCE=memory` 默认模式、Provider Gate 或服务端授权边界。

## Verification（核验）

修复已提交，需重新运行真实 GitHub Actions CI；运行通过前不标记 CI 绿灯。
