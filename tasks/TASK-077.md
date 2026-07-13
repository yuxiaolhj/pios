# TASK-077 — Provider Gate Unit Tests（Provider 安全门单元测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-076

## Delivered（已完成）

- 导出 `resolveDesignHandoffProviderMode()` 供测试和模块 Provider 使用。
- 验证默认 memory 模式正常解析。
- 验证显式 PostgreSQL 但未完成 wiring 时抛出 `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY`。
- 默认 Provider 和生产行为未改变。

## Acceptance Criteria（验收标准）

- [x] 默认配置有单元测试。
- [x] 未接线 PostgreSQL 配置有阻断测试。
- [ ] 完成真实 Postgres service wiring 后更新 gate 行为。
