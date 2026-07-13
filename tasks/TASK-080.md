# TASK-080 — AI Generated Flag Database Constraint Smoke（AI 生成标记数据库约束冒烟）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-079

## Delivered（已完成）

- PostgreSQL smoke test 尝试插入 `ai_generated=false`。
- 数据库必须拒绝该写入；否则 smoke test 失败。
- 正常 Brief、Package 和隔离检查继续执行。
- 测试结束按 package scope 清理临时数据。
- 默认 `memory` Provider 不变。

## Acceptance Criteria（验收标准）

- [x] 数据库拒绝 `ai_generated=false`。
- [x] 约束验证纳入 CI smoke test。
- [x] 临时数据会清理。
- [ ] 完成真实 JWT/JWKS + Postgres end-to-end 验证。
