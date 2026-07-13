# TASK-070 — PostgreSQL Scoped Read Contract Tests（PostgreSQL 范围读取契约测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-069

## Delivered（已完成）

- PostgresDesignHandoffRepository 支持注入 Pool（连接池），便于隔离测试。
- 新增 Package scoped read contract test。
- 新增 Brief scoped read contract test。
- 测试确认 SQL 同时包含 Workspace 与 Project 条件，参数顺序固定。
- 默认 `memory` Provider 保持不变。

## Acceptance Criteria（验收标准）

- [x] Package 查询包含 workspace_id 与 project_id。
- [x] Brief 查询通过 design_packages join 继承 scope。
- [x] 查询参数化且可测试。
- [ ] 接入真实数据库 migration runner 与 Postgres integration test。
- [ ] Provider wiring 仍需等待完整授权与 smoke test。
