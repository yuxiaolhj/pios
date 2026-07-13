# TASK-068 — Design Brief Project Authorization（设计简报项目授权）

**Status（状态）：** In Progress  
**Date（日期）：** 2026-07-13  
**Depends On（依赖）：** TASK-067

## Delivered（已完成）

- Design Brief 创建先读取 Design Package 的 `projectId`。
- 再使用 JWT project memberships 做项目范围授权。
- 增加授权成功测试，确保 Brief 只写入有权限的 Project。
- memory 默认 Provider 保持不变。

## Acceptance Criteria（验收标准）

- [x] Brief 使用 Package 所属 Project 做授权。
- [x] 未授权 Project 不会调用 createBrief。
- [ ] 将 Package 查询改为授权后的 Postgres repository 查询。
- [ ] 增加跨 Workspace + 跨 Project 组合拒绝的 Nest e2e 测试。
- [ ] 通过真实 JWT/JWKS 与 Postgres smoke test 后再接线生产 Provider。
