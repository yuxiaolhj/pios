# TASK-062 — Design Handoff Persistence Schema（设计交接持久化结构）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-061

## Objective（目标）

为 Design Package（设计包）与 Design Brief（设计简报）建立 PostgreSQL 持久化结构，保留来源版本、受保护原始内容、AI 派生内容和创建者审计信息。

## Delivered（已完成）

- 新增 `packages/database/migrations/0004_design_handoff.sql`。
- `design_packages` 保存 workspace/project scope、来源版本列表、设计师、范围、受保护内容、生命周期状态和创建者。
- `design_briefs` 保存来源版本、不可改写的 original_content、derived_summary、open_questions、AI 标记、生命周期状态和创建者。
- 为 workspace、project、package 建立查询索引。
- 通过数据库约束拒绝空来源版本、空范围、空摘要，并强制 `ai_generated = true`。

## Security Boundary（安全边界）

- 当前 API 的 DesignHandoffStore 仍是 development in-memory store（开发期内存仓储）。
- 迁移不会自动切换生产 Provider（生产提供器）。
- 在接入真实 repository（仓储）之前，不新增任何未经过 Workspace/Project authorization（工作空间/项目授权）的读取接口。
- `created_by` 必须由 JWT identity context（JWT 身份上下文）填充，不能由客户端自由指定。

## Acceptance Criteria（验收标准）

- [x] 迁移文件已加入并可由现有 migration runner（迁移执行器）按顺序执行。
- [x] 关键不可变与非空约束已落库。
- [ ] 增加 Postgres repository（PostgreSQL 仓储）并通过授权上下文写入。
- [ ] 增加 conformance tests（契约一致性测试）。
- [ ] 在完成 provider readiness、授权和回滚验证后，再切换默认 provider。

## Next Step（下一步）

实现 DesignPackageRepository / DesignBriefRepository 的 PostgreSQL adapter（适配器），并将写入路径接入当前身份与 Workspace/Project 授权链。
