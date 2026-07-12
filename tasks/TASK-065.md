# TASK-065 — Design Handoff Identity Context（设计交接身份上下文）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-064

## Delivered（已完成）

- Design Handoff 写入端读取 JWT `request.auth.sub`，不接受客户端 actorId。
- PostgreSQL 模式要求 `X-Workspace-Id`。
- 若 JWT 中提供 workspace memberships，则请求 workspace 必须属于 memberships。
- memory 模式保持宽松，方便本地开发。
- 继续使用全局 Idempotency-Key（幂等键）守卫。

## Acceptance Criteria（验收标准）

- [x] actor 身份不再由 Design Handoff body 提供。
- [x] PostgreSQL 模式增加 Workspace context（工作空间上下文）检查。
- [ ] 将 workspaceId、actorId 传入 PostgresDesignHandoffRepository。
- [ ] 将 projectId 与 workspaceId 做数据库级归属校验。
- [ ] 增加跨 Workspace 拒绝和缺少身份上下文的 API conformance tests（契约测试）。

## Security Boundary（安全边界）

尚未切换默认 Provider；memory 模式仍用于开发。只有 JWT/JWKS、WorkspaceAuthorizationGuard、项目归属校验和 PostgreSQL smoke test 全部通过后，才允许接线生产适配器。
