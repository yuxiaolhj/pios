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
- TASK-095：CI Workflow Run Verification（CI 工作流运行核验）。
- TASK-096：CI Trigger Observability（CI 触发可观测性）。
- TASK-097：GitHub Actions Observability Runbook（GitHub Actions 可观测性操作手册）。
- TASK-098：Actions Permissions Connector Limitation（Actions 权限接口连接器限制）。
- TASK-099：CI Lockfile Cache Fix（CI 锁文件缓存修复）。
- TASK-100：CI TypeScript Error Fixes（CI TypeScript 错误修复）。
- TASK-101：Outbox Sync Callback Type（Outbox 同步回调类型修复）。
- TASK-102：Measurement Offline Sync Callback（尺寸页面离线同步回调修复）。
- TASK-103：Next.js Async Route Params（Next.js 异步路由参数修复）。
- TASK-104：Next.js Manifest Route Params（Next.js Manifest 动态路由参数修复）。
- TASK-105：Next.js Package Version Route Params（Next.js 资料包版本动态路由参数修复）。
- TASK-106：Next.js Project Design Package Route Params（Next.js 项目设计包动态路由参数修复）。
- TASK-107：Next.js Survey Activity Route Params（Next.js 勘查活动动态路由参数修复）。
- TASK-108：Next.js Measurements Route Params（Next.js 尺寸页面动态路由参数修复）。
- TASK-109：API Jest TypeScript Configuration（API Jest TypeScript 测试配置修复）。
- TASK-110：Design Handoff SQL Assertion Fix（设计交接 SQL 断言修复）。
- TASK-111：CI #393 Storage and SQL Test Fixes（CI #393 存储与 SQL 测试修复）。
- TASK-112：Nest Express E2E Dependency（Nest Express 端到端测试依赖修复）。
- TASK-113：Survey Freeze E2E Valid Snapshot（勘查冻结端到端有效快照修复）。
- TASK-114：CI #410 Green Verification（CI #410 绿色核验）— Completed。
- TASK-115：Isolated PostgreSQL Provider Wiring（隔离式 PostgreSQL 提供器接线）— Completed（CI #420）。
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
- 离线同步回调只接收解析后的结果数组，不改变离线记录的幂等、冲突和失败语义。

## Pending（待完成）

- Actions 启用/权限状态无法由当前连接器直接读取，需要仓库管理员在 GitHub 页面确认。
- 完成真实 PostgreSQL Provider wiring，使受保护模块在所有配置与集成闸门通过后才可启动。
- 运行真实 JWT/JWKS 与 Postgres integration test（集成测试）。
- 完成 Provider Conformance 与生产就绪闸门后，才评估显式启用 PostgreSQL。

## Current Tasks（当前任务）

- TASK-074：CI Run Verification（CI 运行核验）— Completed（CI #410）。
- TASK-082–TASK-114：Design Handoff 与 CI 修复链路 — Completed。
- TASK-115：隔离式 PostgreSQL Provider 接线 — Completed（CI #420）。
- TASK-116：统一异步设计交接应用端口 — Completed（CI #437）。
- TASK-117：根模块 Provider 选择器与范围读取整合 — Completed（CI #448）。
- TASK-118：真实 JWT/JWKS 与 PostgreSQL 集成闸门 — Completed（CI #455）。
- TASK-119：授权上下文接入与 PostgreSQL 范围符合性测试 — Completed（CI 已通过）。
- TASK-120：授权校验器请求管线接入 — Completed（CI #472）。
- TASK-121：Design Handoff 控制器授权接缝与端到端闸门 — Completed（CI 已通过）。
- TASK-122：真实 JWT/JWKS 与 PostgreSQL Provider Conformance 闸门 — Completed（CI 已通过）。
- TASK-123：真实环境 JWT/JWKS + PostgreSQL 集成核验 — Blocked（等待专用测试环境配置）。
- TASK-124：专用集成测试环境准备 — 规划中。
