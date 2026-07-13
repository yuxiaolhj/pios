# TASK-084 — Design Handoff Service Delegation Test（设计交接应用服务委托测试）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-083

## Delivered（已完成）

- 新增 DesignHandoffService delegation unit test。
- 验证 Package 创建、Package 查询和 Brief 创建均委托给 Store。
- 验证应用服务边界不改变现有 memory 行为。
- 授权和 Provider gate 仍由现有控制器/模块负责。

## Acceptance Criteria（验收标准）

- [x] Service delegation 有独立测试。
- [x] Store 不被 Controller 直接绕过。
- [ ] 将 Service 依赖替换为 DesignHandoffPort。
- [ ] 完成 PostgreSQL Provider wiring 与真实集成测试。
