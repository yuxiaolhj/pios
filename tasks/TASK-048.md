# TASK-048 — Authorized Offline Photo Auto Upload（授权离线照片自动上传）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-047, user authorization for automatic photo upload

## Outcome

When network connectivity returns, queued photos automatically retry:

1. upload intent;
2. direct object-storage upload;
3. Asset Version registration;
4. local IndexedDB removal after success.

Each item retries at most three times and remains queued on failure.

## Safety

Automatic upload was enabled only after explicit user authorization. The queue still requires the configured Workspace scope and Asset/Visit references.
