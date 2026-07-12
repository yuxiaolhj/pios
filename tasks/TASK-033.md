# TASK-033 — S3 Upload Intent API（S3 上传意图 API）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-032, Authentication Boundary V1

## Outcome

The API now creates short-lived signed PUT URLs for image assets through an S3-compatible provider.

## Configuration

- S3_ENDPOINT;
- S3_REGION;
- S3_BUCKET;
- S3_ACCESS_KEY_ID;
- S3_SECRET_ACCESS_KEY;
- S3_FORCE_PATH_STYLE when required by the provider.

## Rules

- only image MIME types are accepted;
- maximum declared size is 50 MB;
- keys are workspace-scoped and random;
- URLs expire after 10 minutes;
- file bytes never pass through the API process.

## Boundary

Asset Version registration and post-upload hash verification still need to be connected to PostgreSQL.
