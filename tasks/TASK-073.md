# TASK-073 — PostgreSQL Design Handoff Isolation Smoke（PostgreSQL 设计交接隔离冒烟）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-072

## Delivered（已完成）

- smoke test 临时写入一条 Design Package 和 Design Brief。
- 正确 Workspace + Project 范围可见。
- 错误 Workspace 查询返回 0。
- 错误 Project 查询返回 0。
- 测试结束自动删除临时数据。
- 默认 `memory` Provider 不变。

## Acceptance Criteria（验收标准）

- [x] 验证正确范围可读。
- [x] 验证跨 Workspace 隔离。
- [x] 验证跨 Project 隔离。
- [x] 清理 smoke 数据。
- [ ] 接入真实 JWT/JWKS authorization smoke test。
- [ ] 完成 Provider wiring 前的最终集成验收。
