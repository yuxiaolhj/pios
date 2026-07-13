# TASK-116：Unified Async Design Handoff Application Boundary（统一异步设计交接应用端口）

**Status（状态）：** Implemented，待 CI 核验  
**Date（日期）：** 2026-07-13  
**Related（关联）：** TASK-091、TASK-093、TASK-115

## Objective（目标）

统一 Design Handoff（设计交接）应用层的调用边界，使应用服务能够安全等待异步 Provider，同时保持现有 memory（内存）默认路径和同步调用兼容。

## Implemented（已实现）

- DesignHandoffApplicationPort（设计交接应用端口）返回 MaybePromise，可承载 memory 与 PostgreSQL Provider。
- 资料包读取接受带范围的查询对象，并保留旧的 packageId 字符串调用兼容。
- Memory adapter（内存适配器）统一解析两种查询形式，继续忽略仅属于认证上下文的字段。
- Service delegation test（服务委托测试）改为异步断言，覆盖统一边界。
- Controller（控制器）保持现有授权逻辑与路由行为不变；本任务不切换根模块 Provider。

## Safety（安全）

- PIOS_PERSISTENCE=memory 仍为默认值。
- 未修改 AppModule（根模块）Provider 选择，也未启用 PostgreSQL。
- 未放宽 Workspace/Project authorization（工作空间/项目授权）。
- PostgreSQL 真实 JWT/JWKS 与 integration test（集成测试）仍是后续闸门。

## Verification（核验）

- 本地静态检查未在当前环境执行。
- 需要 GitHub Actions CI 运行核验；通过后再进入 TASK-117（根模块 Provider selector 与范围读取整合）。
