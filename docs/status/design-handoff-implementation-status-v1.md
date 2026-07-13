# Design Handoff Implementation Status V1（设计交接实现状态 V1）

**Project（项目）：** PIOS  
**Date（日期）：** 2026-07-13  
**Authority（依据）：** Architecture Baseline V1.1 Accepted（架构基线 V1.1，已接受）与 Product Bible V1 Accepted（产品圣经 V1，已接受）

## Completed（已完成）

- Design Handoff Contract V1（设计交接契约 V1）与 TASK-059、TASK-082 对齐。
- Design Handoff API Contract V1（设计交接 API 契约 V1）与 TASK-090。
- Design Handoff API（设计交接 API）与项目级 Web workspace（工作区）页面。
- `0004_design_handoff.sql` PostgreSQL migration（数据库迁移）。
- `DesignPackage` / `DesignBrief` types（类型）、`DesignHandoffPort`（仓储端口）和 PostgreSQL adapter（数据库适配器）。
- `DesignHandoffService`（设计交接应用服务）应用层边界。
- TASK-084：应用服务委托测试。
- TASK-086：应用端口显式 Nest 注入 token。
- TASK-087：默认 memory 模块组装测试。
- TASK-088：显式 PostgreSQL 未接线时模块编译阻断测试。
- TASK-089 / ADR-006：Provider Gate 架构决策记录。
- TASK-090：Design Handoff API Contract V1（设计交接 API 契约 V1）。
- TASK-091：Memory Application Adapter Boundary（内存应用适配器边界）。
- TASK-092：Authenticated Handoff Context Propagation（已认证交接上下文传递）。
- TASK-093：Async PostgreSQL Application Adapter（异步 PostgreSQL 应用适配器）。
- TASK-094：Gated PostgreSQL Design Handoff Module（受 Provider Gate 保护的 PostgreSQL 设计交接模块）。
- TASK-095：CI Workflow Run Verification（CI 工作流运行核验，未观察到运行）。
- TASK-096：CI Trigger Observability（CI 触发可观测性，仍未观察到运行）。
- TASK-097：GitHub Actions Observability Runbook（GitHub Actions 可观测性操作手册）。
- TASK-098：Actions Permissions Connector Limitation（Actions 权限接口连接器限制）。
- TASK-099：CI Lockfile Cache Fix（CI 锁文件缓存修复）。
- TASK-100：CI TypeScript Error Fixes（CI TypeScript 错误修复）。
- TASK-101：Outbox Sync Callback Type（Outbox 同步回调类型问题已定位，待源码确认）。
- JWT actor context（JWT 身份上下文）、`X-Workspace-Id`、Workspace membership 与 Project membership 校验。
- Design Package/Brief scoped reads（带 Workspace/Project 范围读取）。
- 授权单元测试、Repository contract tests（仓储契约测试）。
- CI migration coverage（CI 迁移覆盖）和 PostgreSQL schema/isolation smoke tests（结构/隔离冒烟测试）。

## Safety Boundaries（安全边界）

- `PIOS_PERSISTENCE=memory` 仍是默认 Provider（默认提供器）。
- 不接受客户端提供的 `actorId`；生产写入必须来自 JWT `sub`。
- 未通过 Workspace/Project authorization（工作空间/项目授权）的读取不会开放。
- 受保护客户内容不能被 AI 改写。
- Frozen Package Version（冻结资料包版本）保持不可变；修改必须创建新版本。
- 显式选择 PostgreSQL 但真实 wiring 未完成时，模块启动会阻断，而不是静默使用内存。
- PostgreSQL 模块未导入默认内存模块（默认运行路径不受影响）。

## Pending（待完成）

- 需要修复 `outbox-sync.ts` 回调类型并重新运行 CI；当前仍不能标记为通过。
- Actions 启用/权限状态无法由当前连接器直接读取，需要仓库管理员在 GitHub 页面确认。
- 完成真实 PostgreSQL Provider wiring，使受保护模块在所有配置与集成闸门通过后才可启动。
- 运行真实 JWT/JWKS 与 Postgres integration test（集成测试）。
- 完成 Provider Conformance 与生产就绪闸门后，才评估显式启用 PostgreSQL。

## Current Tasks（当前任务）

- TASK-074：CI Run Verification（CI 运行核验）— Pending。
- TASK-082：Design Handoff Contract Alignment（设计交接契约对齐）— Completed。
- TASK-083：Design Handoff Application Service Boundary（设计交接应用服务边界）— Completed。
- TASK-084：Design Handoff Service Delegation Test（设计交接服务委托测试）— Completed。
- TASK-086：Explicit Application Port Injection（应用端口显式注入）— Completed。
- TASK-087–088：模块组装与 PostgreSQL Provider 安全门测试 — Completed。
- TASK-089：Design Handoff Provider Gate ADR（设计交接 Provider 安全门 ADR）— Completed。
- TASK-090：Design Handoff API Contract V1（设计交接 API 契约 V1）— Completed。
- TASK-091：Memory Application Adapter Boundary（内存应用适配器边界）— Completed。
- TASK-092：Authenticated Handoff Context Propagation（已认证交接上下文传递）— Completed。
- TASK-093：Async PostgreSQL Application Adapter（异步 PostgreSQL 应用适配器）— Completed。
- TASK-094：Gated PostgreSQL Design Handoff Module（受 Provider Gate 保护的 PostgreSQL 设计交接模块）— Completed。
- TASK-095：CI Workflow Run Verification（CI 工作流运行核验）— Completed（未观察到运行）。
- TASK-096：CI Trigger Observability（CI 触发可观测性）— Completed（仍未观察到运行）。
- TASK-097：GitHub Actions Observability Runbook（GitHub Actions 可观测性操作手册）— Completed。
- TASK-098：Actions Permissions Connector Limitation（Actions 权限接口连接器限制）— Completed。
- TASK-099：CI Lockfile Cache Fix（CI 锁文件缓存修复）— Completed。
- TASK-100：CI TypeScript Error Fixes（CI TypeScript 错误修复）— Completed。
- TASK-101：Outbox Sync Callback Type（Outbox 同步回调类型）— Pending。
- 下一阶段：取得 `outbox-sync.ts` 源码后完成最后两个类型错误，不改变 memory 默认。
