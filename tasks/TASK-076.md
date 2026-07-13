# TASK-076 — Unwired PostgreSQL Provider Runtime Gate（未接线 PostgreSQL Provider 运行时安全门）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-075

## Delivered（已完成）

- DesignHandoffModule 增加 Provider mode runtime gate（Provider 模式运行时安全门）。
- 默认 `memory` 正常启动。
- 显式选择 `postgres` 但真实 wiring 未完成时，启动立即抛出 `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY`。
- 防止“配置看似 PostgreSQL、实际写入内存”的假切换。

## Acceptance Criteria（验收标准）

- [x] 未接线 PostgreSQL Provider 不会静默运行。
- [x] memory 默认模式保持可用。
- [ ] 完成真实 DesignHandoffPort service wiring。
- [ ] Provider conformance、JWT/JWKS 和 Postgres integration tests 全部通过后移除该阻断。
