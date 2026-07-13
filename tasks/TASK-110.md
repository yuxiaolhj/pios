# TASK-110：Design Handoff SQL Assertion Fix（设计交接 SQL 断言修复）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Scope（范围）：** `apps/api/src/design-handoff/postgres-design-handoff.repository.content.spec.ts`

## Problem（问题）

CI #388 已通过 Jest 配置，但保护性 Design Brief（设计简报）测试仍把 SQL 返回字段 `ai_generated` 误判为客户原文内容字段，导致断言失败。数据库迁移与领域契约明确要求 `ai_generated = true`，该列属于系统元数据。

## Change（变更）

- 断言 SQL 显式返回 `ai_generated AS "aiGenerated"`。
- 改为检查原始客户内容参数不包含 `ai_generated`，保持客户内容保护边界。
- 不修改生产仓储逻辑或 AI 标记语义。

## Verification（核验）

等待 GitHub Actions 重新运行；若仍有第二个测试套件失败，按新日志继续处理。
