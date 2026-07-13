# TASK-088 — PostgreSQL Provider Gate Assembly Test（PostgreSQL Provider 安全门组装测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-087

## Delivered（已完成）

- Nest 模块组装测试新增显式 PostgreSQL 场景。
- 当 `PIOS_PERSISTENCE=postgres` 且 `PIOS_DESIGN_HANDOFF_PROVIDER=postgres` 时，模块编译必须失败。
- 失败信息必须包含 `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY`。
- 防止未完成 wiring 时误启动或静默退回 memory。

## Acceptance Criteria（验收标准）

- [x] 默认 memory 模块组装通过。
- [x] 显式 PostgreSQL 未接线时组装阻断。
- [ ] 完成真实 adapter wiring 后将阻断测试改为成功组装测试。
