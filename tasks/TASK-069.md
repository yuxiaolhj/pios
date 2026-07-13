# TASK-069 — Scoped Design Handoff Repository Reads（带范围的设计交接读取）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-068

## Delivered（已完成）

- `DesignHandoffPort` 增加带范围的 `getPackage` 和 `listBriefs`。
- `PostgresDesignHandoffRepository` 的查询必须同时匹配 `workspace_id`、`project_id` 和 package ID。
- Brief 查询通过 Package join 继承 Workspace/Project scope。
- 未命中授权范围返回空结果，不跨租户泄露数据。
- 默认 `memory` Provider 保持不变。

## Acceptance Criteria（验收标准）

- [x] Package 查询包含 Workspace 与 Project 条件。
- [x] Brief 查询继承 Package 的 Workspace 与 Project 条件。
- [x] 查询使用参数化 SQL。
- [ ] 接入授权后的 service 与真实 JWT claims。
- [ ] 增加 repository integration tests（仓储集成测试）。
- [ ] Postgres smoke test 通过后再启用 Provider wiring。
