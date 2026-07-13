# TASK-079 — PostgreSQL Protected Brief Write Test（PostgreSQL 受保护简报写入测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-078

## Delivered（已完成）

- 新增 PostgresDesignHandoffRepository createBrief 写入测试。
- 验证 `originalContent` 通过参数化 JSONB 参数原样传递。
- 验证 `derivedSummary` 使用独立参数传递。
- 验证 SQL 不由应用层覆盖 `ai_generated`，由数据库默认值保持 true。
- 默认 `memory` Provider 不变。

## Acceptance Criteria（验收标准）

- [x] 客户原始内容不被 SQL 拼接或改写。
- [x] AI 派生摘要与原始内容分离。
- [x] AI 标记由数据库约束/默认值保护。
- [ ] 真实 Postgres integration test 验证数据库默认值。
