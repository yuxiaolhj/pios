# TASK-071 — CI Design Handoff Migration Coverage（CI 设计交接迁移覆盖）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-070

## Delivered（已完成）

- CI PostgreSQL migration step 新增 `0004_design_handoff.sql`。
- 迁移顺序保持 0001 → 0002 → 0003 → 0004。
- PostgreSQL smoke test 继续在迁移后执行。
- 未改变 `PIOS_PERSISTENCE=memory` 默认 Provider。

## Acceptance Criteria（验收标准）

- [x] CI 会执行 Design Handoff 数据库迁移。
- [x] 现有 API unit/e2e 测试流程不变。
- [ ] 在 CI 中启用真实 JWT/JWKS 配置的 Postgres authorization smoke test。
- [ ] 将 Design Handoff adapter contract tests 纳入 CI 报告。
