# TASK-089 — Design Handoff Provider Gate ADR（设计交接 Provider 安全门 ADR）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-088

## Delivered（已完成）

- 新增 ADR-006，正式记录 Design Handoff Provider Gate。
- 固定 memory 默认、PostgreSQL 显式启用、配置缺失阻断和 wiring 未完成阻断规则。
- 明确禁止静默 fallback。
- 明确 Provider 替换不得改变客户内容、冻结版本和审计身份规则。

## Acceptance Criteria（验收标准）

- [x] Provider gate 决策写入 `docs/adr/`。
- [x] 与 Architecture Baseline V1.1 的 Provider Independence 原则一致。
- [ ] 在真实 PostgreSQL wiring 与生产就绪评审完成后复审 ADR。
