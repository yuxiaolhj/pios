# TASK-075 — Explicit Design Handoff Provider Gate（显式设计交接 Provider 安全门）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-074

## Delivered（已完成）

- 新增 `designHandoffProviderMode()` 配置函数。
- 默认返回 `memory`。
- 只有显式设置 `PIOS_DESIGN_HANDOFF_PROVIDER=postgres` 且 `PIOS_PERSISTENCE=postgres` 时才允许 PostgreSQL。
- memory 模式误配置 PostgreSQL Provider 会立即抛出安全错误。
- 增加配置单元测试。

## Acceptance Criteria（验收标准）

- [x] 默认 Provider 不变。
- [x] 显式 PostgreSQL 选择有安全前置条件。
- [x] 错误组合会快速失败。
- [ ] 完成 Provider wiring 前的真实授权与 CI 运行验证。
