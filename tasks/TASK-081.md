# TASK-081 — Frozen Source Version Constraint Smoke（冻结来源版本约束冒烟）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-080

## Delivered（已完成）

- PostgreSQL smoke test 尝试插入空 `source_version_ids`。
- 数据库必须拒绝空来源列表。
- 正常 Design Package/Brief、AI 标记和隔离检查继续执行。
- 默认 `memory` Provider 不变。

## Acceptance Criteria（验收标准）

- [x] 空来源版本写入被数据库约束拒绝。
- [x] 约束验证纳入 CI smoke test。
- [ ] 真实 frozen package version（冻结资料包版本）归属校验接入 repository integration test。
