# TASK-108：Measurements Route Params Fix（尺寸页面动态路由参数修复）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Scope（范围）：** `apps/web/app/visit/[visitId]/measurements/page.tsx`

## Problem（问题）

CI #378 在 Next.js 15 production build 阶段失败：动态路由页面仍将 `params` 声明为同步对象，违反 Next.js 15 的 `PageProps` 约束。

## Change（变更）

- 将 `params` 类型改为 `Promise<{ visitId: string }>`。
- 使用 React `use(params)` 解包 `visitId`。
- 保持尺寸保存、离线暂存与同步回调业务语义不变。

## Verification（核验）

- 等待 GitHub Actions CI 重新运行。
- Node.js 20 弃用提示为非阻塞警告。
