# PIOS MASTER PLAN（PIOS 总体开发计划）

**Date（日期）：** 2026-07-13  
**Source of Truth（唯一真源）：** GitHub repository `yuxiaolhj/pios`

## Accepted Baselines（已接受基线）

- [x] Architecture Baseline V1.1（架构基线 V1.1）— Accepted。
- [x] Product Bible V1（产品圣经 V1）— Accepted。
- [x] Business Dictionary V1.1（业务词典 V1.1）— BO-001–BO-029 accepted。

## Current MVP Loop（当前 MVP 闭环）

Workspace → Project → Survey → Package Freeze → Design Handoff → AI Design Brief → Human Design Readiness

## Design Handoff Phase（设计交接阶段）

- [x] TASK-059–061：Design Handoff contract、API、Web workspace。
- [x] TASK-062：`0004_design_handoff.sql` migration。
- [x] TASK-063–070：PostgreSQL adapter、范围读取、授权与契约测试。
- [x] TASK-071–073：CI migration coverage、schema/isolation smoke tests。
- [x] TASK-075–077：显式 Provider 配置与未接线运行时安全门。
- [x] TASK-078–081：客户内容保护、AI 标记与冻结来源约束测试。
- [x] TASK-082：Design Handoff Contract V1（设计交接契约 V1）。
- [x] TASK-083–084：DesignHandoffService 应用服务边界与委托测试。
- [x] TASK-085–086：应用端口解耦与显式 Nest 注入。
- [x] TASK-087–088：模块组装与 PostgreSQL Provider 安全门测试。
- [x] TASK-089：ADR-006 Provider Gate 架构决策。
- [x] TASK-090：Design Handoff API Contract V1（设计交接 API 契约 V1）。
- [x] TASK-091：Memory Application Adapter Boundary（内存应用适配器边界）。
- [x] TASK-092：Authenticated Handoff Context Propagation（已认证交接上下文传递）。
- [x] TASK-093：Async PostgreSQL Application Adapter（异步 PostgreSQL 应用适配器）。
- [x] TASK-094：Gated PostgreSQL Design Handoff Module（受 Provider Gate 保护的 PostgreSQL 设计交接模块）。
- [x] TASK-095：CI Workflow Run Verification（CI 工作流运行核验）。
- [x] TASK-096：CI Trigger Observability（CI 触发可观测性）。
- [x] TASK-097：GitHub Actions Observability Runbook（GitHub Actions 可观测性操作手册）。
- [x] TASK-098：Actions Permissions Connector Limitation（Actions 权限接口连接器限制）。
- [x] TASK-099：CI Lockfile Cache Fix（CI 锁文件缓存修复）。
- [x] TASK-100：CI TypeScript Error Fixes（CI TypeScript 错误修复）。
- [x] TASK-101：Outbox Sync Callback Type（Outbox 同步回调类型）。
- [x] TASK-102：Measurement Offline Sync Callback（尺寸页面离线同步回调类型）。
- [x] TASK-103：Next.js Async Route Params（Next.js 异步路由参数类型）。
- [x] TASK-104：Next.js Manifest Route Params（Next.js Manifest 异步路由参数类型）。
- [x] TASK-105：Next.js Package Version Route Params（Next.js 资料包版本异步路由参数类型）。
- [x] TASK-106：Next.js Project Design Package Route Params（Next.js 项目设计包异步路由参数类型）。
- [x] TASK-107：Next.js Survey Activity Route Params（Next.js 勘查活动异步路由参数类型）。
- [x] TASK-108：Next.js Measurements Route Params（Next.js 尺寸页面异步路由参数类型）。
- [x] TASK-109：API Jest TypeScript Configuration（API Jest TypeScript 测试配置）。
- [x] TASK-110：Design Handoff SQL Assertion Fix（设计交接 SQL 断言修复）。
- [x] TASK-111：CI #393 Storage and SQL Test Fixes（CI #393 存储与 SQL 测试修复）。
- [x] TASK-112：Nest Express E2E Dependency（Nest Express 端到端测试依赖修复）。
- [x] TASK-113：Survey Freeze E2E Valid Snapshot（勘查冻结端到端有效快照修复）。
- [x] TASK-114：CI #410 Green Verification（CI #410 绿色核验）。
- [x] TASK-115：Isolated PostgreSQL Provider Wiring（隔离式 PostgreSQL 提供器接线；CI #420 已核验）。
- [x] TASK-116：Unified Async Design Handoff Application Boundary（统一异步设计交接应用端口；CI #437 已核验）。
- [x] TASK-117：Root Provider Selector and Scoped Reads（根模块 Provider 选择器与范围读取整合；CI #448 已核验）。
- [x] TASK-118：Real JWT/JWKS and PostgreSQL Integration Gates（真实 JWT/JWKS 与 PostgreSQL 集成闸门；CI #455 已核验）。
- [x] TASK-119：Authorization Context Integration and PostgreSQL Scope Conformance（授权上下文接入与 PostgreSQL 范围符合性；CI 已通过）。
- [x] TASK-120：Authorization Guard Request Pipeline Integration（授权校验器请求管线接入；CI #472 已核验）。
- [x] TASK-121：Design Handoff Controller Authorization Seam and E2E Gates（Design Handoff 控制器授权接缝与端到端闸门；CI 已核验）。
- [x] TASK-122：Real JWT/JWKS and PostgreSQL Provider Conformance Gates（真实 JWT/JWKS 与 PostgreSQL Provider Conformance 闸门；CI 已核验）。
- [x] TASK-123：Real Environment JWT/JWKS + PostgreSQL Integration Verification（真实环境 JWT/JWKS + PostgreSQL 集成核验；CI #520 已核验）。
- [x] TASK-124：PostgreSQL Survey/Freeze Conformance Gate（PostgreSQL 勘查/冻结符合性闸门；CI #535 已核验）。
- [x] TASK-125：Real JWT Command Guard Pipeline（真实 JWT 命令请求 Guard 管线；CI #549 已核验）。

## Current Safety State（当前安全状态）

- `PIOS_PERSISTENCE=memory` remains the default Provider（默认提供器）。
- Client-provided `actorId` is not accepted; PostgreSQL writes must use JWT `sub`（客户端不能提交 actorId）。
- Workspace and Project scope must be authorized server-side（Workspace/Project 范围必须服务端授权）。
- Protected customer content is preserved verbatim（客户受保护内容原样保留）。
- Frozen Package Versions are immutable（冻结资料包版本不可变）。
- API creation does not approve, freeze, or establish effective versions（API 创建不代表批准、冻结或生效）。
- Memory mode is isolated behind an application adapter（内存模式已隔离在应用适配器之后）。
- The PostgreSQL adapter module is isolated and not imported by the memory path（PostgreSQL 适配器模块与内存路径隔离）。
- Offline sync callbacks receive resolved result arrays and preserve idempotent retry semantics（离线同步回调接收解析结果数组并保持幂等重试语义）。

## Blocking Gates（阻塞闸门）

- [x] GitHub Actions CI #410 is observable and green for migrations, tests, and smoke checks（迁移、测试与冒烟核验已通过）。
- [x] Real JWT/JWKS + PostgreSQL integration tests pass。
- [x] Complete PostgreSQL Provider wiring is ready and approved。
- [x] Provider Conformance and production-readiness review is complete（Provider 接线、真实 JWT/JWKS、Survey/Freeze 闭环与冻结不可变性均已通过 CI）。

## Next Execution Order（下一步执行顺序）

1. Keep PostgreSQL explicitly opt-in and preserve the memory default（保持 PostgreSQL 显式启用并保留 memory 默认模式）。
2. Verify authenticated requests enter the real PostgreSQL Survey/Freeze API（验证带认证请求进入真实 PostgreSQL 勘查/冻结 API）。
3. Complete the first MVP closed loop: Survey → Freeze → Design Handoff（完成第一个 MVP 闭环：勘查 → 冻结 → 设计交接）。
