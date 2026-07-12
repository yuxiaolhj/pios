# TASK-038 — Storage Identity Tests（存储身份测试）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-037, TASK-022

## Coverage

- actor attribution comes from JWT request context;
- workspace scope is passed separately;
- a spoofed actor field in request data is ignored;
- storage registration receives the authenticated actor ID.

## Boundary

These tests validate application wiring without external S3 credentials. Full signed-token plus S3 HeadObject integration remains deployment-specific.
