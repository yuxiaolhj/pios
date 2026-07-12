# TASK-061 — Design Handoff Workspace UI（设计交接工作区界面）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-12  
**Depends On（依赖）：** TASK-059, TASK-060

## Objective（目标）

把 Design Handoff（设计交接）合同与 API 接入可操作的 Web 工作区，让项目成员可以基于已冻结的来源版本创建 Design Package（设计包），并生成 AI Design Brief（AI 设计简报）。

## Scope（范围）

- 在 API AppModule 注册 DesignHandoffModule。
- 新增项目级 Design Handoff 页面。
- 页面支持来源版本、指定设计师、范围、受保护内容与待确认问题录入。
- 受保护内容通过原始内容字段传递，AI 只生成 derivedSummary（派生摘要）与 openQuestions（待确认问题）。
- API 对来源版本、设计师、范围和派生摘要做最小字段校验。
- 不在客户端收集或伪造 actorId；鉴权与权限由 API 全局 guard 和 JWT 上下文负责。
- 不新增未经授权的查询接口；Design Package/Brief 查询需等待 Workspace/Project 授权路径接入。

## Acceptance Criteria（验收标准）

- [x] API 可发现 Design Handoff 路由。
- [x] 页面可创建 Design Package。
- [x] 页面可为已创建的 Design Package 创建 Design Brief。
- [x] 页面明确受保护内容不可被 AI 改写。
- [x] API 拒绝空来源版本、空设计师、空范围和空派生摘要。
- [ ] 接入真实身份、Workspace/Project 授权和持久化仓储后再关闭任务。

## Next Step（下一步）

接入真实 Design Package/Brief Postgres repository，并增加 API conformance tests（契约一致性测试）；所有读取接口必须先经过 Workspace/Project 授权。
