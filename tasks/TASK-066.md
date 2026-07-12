# TASK-066 — Design Handoff Authorization Tests（设计交接授权测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-065

## Delivered（已完成）

- 新增 Design Handoff controller authorization spec。
- 覆盖 memory 模式本地开发兼容。
- 覆盖 PostgreSQL 模式缺少 JWT identity 的拒绝。
- 覆盖跨 Workspace membership 的拒绝。
- 验证授权失败时不会调用 store 写入。

## Acceptance Criteria（验收标准）

- [x] 缺少身份上下文返回明确错误。
- [x] Workspace 不在 JWT membership 中时拒绝。
- [x] 授权失败不会写入 Design Package。
- [ ] 接入完整 Nest e2e pipeline 和真实 JWT/JWKS fixtures。
- [ ] 增加 Project scope 与 project_id 归属校验。
- [ ] 通过 Postgres smoke test 后再接线生产 Provider。
