# TASK-067 — Design Handoff Project Scope Authorization（设计交接项目范围授权）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-066

## Delivered（已完成）

- PostgreSQL 模式下，Design Package 创建要求项目 ID 出现在 JWT project memberships（项目成员范围）中。
- Workspace membership 与 Project membership 分开校验。
- 新增跨 Project 拒绝测试。
- memory 模式保持本地开发兼容。

## Acceptance Criteria（验收标准）

- [x] 未授权 Project 返回 `PROJECT_ACCESS_DENIED`。
- [x] 授权失败不调用 DesignHandoffStore。
- [ ] 将 project membership claim 与正式 ProjectAuthorizationGuard（项目授权守卫）统一。
- [ ] 为 Design Brief 根据 package 所属 Project 做同等校验。
- [ ] 增加真实 JWT/JWKS e2e 测试。
