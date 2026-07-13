# TASK-072 — Design Handoff PostgreSQL Smoke Assertions（设计交接 PostgreSQL 冒烟断言）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-071

## Delivered（已完成）

- PostgreSQL smoke test 新增 `design_packages`、`design_briefs` 表断言。
- 新增关键字段断言：Workspace/Project scope、来源版本、受保护原始内容、Brief 派生摘要和 `ai_generated`。
- 保留原有冻结触发器与 MVP 表断言。
- 未改变 memory 默认 Provider。

## Acceptance Criteria（验收标准）

- [x] 迁移执行后验证 Design Handoff 表存在。
- [x] 关键字段缺失时 smoke test 失败。
- [x] CI 会自动运行该 smoke test。
- [ ] 增加真实数据写入与 Workspace/Project 隔离验证。
- [ ] 完整授权链通过后再接线生产 Provider。
