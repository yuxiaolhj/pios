# TASK-064 — PostgreSQL Authentication Configuration Gate（PostgreSQL 鉴权配置安全门）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-063

## Delivered（已完成）

- 更新 `assertPostgresConfiguration()`。
- 当 `PIOS_PERSISTENCE=postgres` 时，启动必须同时具备：
  - `DATABASE_URL`
  - `AUTH_JWKS_URL`
  - `AUTH_ISSUER`
  - `AUTH_AUDIENCE`
- `memory` 模式不受影响。
- 缺少任一配置时，API 在 Nest 启动前立即失败，避免无鉴权的 PostgreSQL 生产运行。

## Boundary（边界）

- 尚未切换 Design HandoffModule 的默认 Provider。
- 尚未将 `created_by` 从 controller body 读取；后续必须从 JWT identity context（JWT 身份上下文）获取。
- WorkspaceAuthorizationGuard（工作空间授权守卫）和 CommandPermissionGuard（命令权限守卫）仍是启用 PostgreSQL Provider 的前置条件。

## Acceptance Criteria（验收标准）

- [x] PostgreSQL 模式增加完整鉴权配置安全门。
- [x] memory 模式保持兼容。
- [ ] 将 Design Handoff 写入 service 接入 identity context。
- [ ] 在授权 conformance tests（契约测试）通过后接线 Postgres Provider。
