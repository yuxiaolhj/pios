# TASK-112：Nest Express E2E Dependency（Nest Express 端到端测试依赖）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Scope（范围）：** `apps/api/package.json`

## Problem（问题）

CI #400 的 API 单元测试已通过，但端到端测试在创建 Nest application 时失败：`@nestjs/platform-express` package is missing。

## Change（变更）

在 API runtime dependencies 中加入 `@nestjs/platform-express@^11.0.0`，与当前 Nest 11 版本保持一致。

## Verification（核验）

等待 GitHub Actions 重新运行。该依赖只修复测试/HTTP 平台启动，不改变业务逻辑或持久化安全边界。
