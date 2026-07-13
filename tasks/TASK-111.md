# TASK-111：CI #393 Storage and SQL Test Fixes（CI #393 存储与 SQL 测试修复）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13

## Fixes（修复）

- 修正 Design Handoff SQL alias assertion（设计交接 SQL 别名断言）的转义，确保测试期待真实 SQL 文本 `ai_generated AS "aiGenerated"`。
- 将 `StorageController`（存储控制器）请求体中的 `visitId` 恢复为可选，兼容内存模式的历史调用；PostgreSQL 模式仍由服务层强制要求身份与访问现场上下文。

## Safety（安全性）

不会放宽 PostgreSQL 写入安全门：显式 PostgreSQL 模式缺少 `visitId`、Workspace 或 actor 身份时仍会阻断。
