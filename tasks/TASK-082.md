# TASK-082 — Design Handoff Contract Alignment（设计交接契约对齐）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-081

## Delivered（已完成）

- 更新 `docs/design/design-handoff-contract-v1.md`。
- 增加 JWT `sub`、`X-Workspace-Id`、Workspace/Project membership 规则。
- 增加空 `sourceVersionIds` 拒绝规则。
- 增加 `originalContent`、`derivedSummary`、`ai_generated=true` 保护规则。
- 增加显式 Provider gate 和未接线阻断错误。
- 同步 API/UI/数据库/测试完成度。

## Acceptance Criteria（验收标准）

- [x] 契约文档反映当前实现边界。
- [x] 未把 PostgreSQL 误标记为已启用生产 Provider。
- [x] 保留冻结版本不可改写和 AI 不改客户事实原则。
- [ ] CI 与真实 JWT/JWKS e2e 验证完成后再更新为 Accepted。
