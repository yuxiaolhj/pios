# TASK-063 — Design Handoff PostgreSQL Adapter（设计交接 PostgreSQL 适配器）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-062

## Delivered（已完成）

- 新增 `DesignPackage` / `DesignBrief` 持久化类型。
- 新增 `DesignHandoffPort`（设计交接仓储端口）。
- 新增 `PostgresDesignHandoffRepository`（PostgreSQL 设计交接适配器）。
- 所有 SQL 使用参数化查询。
- `workspaceId`、`projectId`、`actorId` 作为服务端写入边界；客户端不得覆盖 `created_by`。
- 保留当前内存 Provider（提供器）作为默认模式，未自动切换生产配置。

## Security Boundary（安全边界）

- Postgres adapter 只提供写入端口，暂不暴露读取接口。
- Workspace/Project authorization（工作空间/项目授权）与 JWT identity context（JWT 身份上下文）接入后，才能在 API module（API 模块）中启用该 adapter。
- 迁移与 adapter 均不覆盖原始受保护内容。

## Acceptance Criteria（验收标准）

- [x] 设计交接 Postgres adapter 已生成。
- [x] SQL 参数化并写入审计字段。
- [x] 默认 Provider 仍为 memory。
- [ ] 接入 JWT claims 与 Workspace/Project 授权服务。
- [ ] 增加 adapter conformance tests（适配器契约测试）。
- [ ] 通过 PostgreSQL smoke test（冒烟测试）后再允许配置启用。

## Next Step（下一步）

将 `DesignHandoffPort` 接入授权后的 service，并在 `PIOS_PERSISTENCE=postgres` 下增加显式 provider wiring（提供器接线）。
