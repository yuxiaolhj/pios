# PIOS Object Storage Contract V1

**中文名称：PIOS 对象存储契约 V1**  
**Status（状态）：** Review（审核中）

## 1. Storage Boundary（存储边界）

Binary files are stored in S3-compatible object storage. PostgreSQL stores only:

- logical Digital Asset identity;
- Asset Version;
- storage key;
- content hash;
- MIME type;
- byte size;
- provenance and access metadata.

## 2. Upload Flow（上传流程）

1. authenticated client requests an upload intent;
2. API validates workspace and asset role;
3. API returns a short-lived signed PUT URL and Asset Version ID;
4. client uploads bytes directly to object storage;
5. client confirms upload with content hash and byte size;
6. API verifies metadata and marks Asset Version registered;
7. Visit-to-Asset relation is created in the same business scope.

## 3. Download Flow（下载流程）

The API returns short-lived signed GET URLs only after authorization. Storage keys are never public identifiers.

## 4. Safety Rules（安全规则）

- bucket is private;
- signed URLs expire quickly;
- content hash is required for registered versions;
- MIME type and size limits are enforced;
- overwriting an existing Asset Version is prohibited;
- failed or abandoned uploads remain non-registered and are garbage-collectable;
- credentials come from deployment secrets.

## 5. MVP Asset Classes（MVP资产类型）

- site_photo;
- measurement_annotation;
- flat_design_preview;
- customer_reference;
- generated_visualization.

## 6. Acceptance Checklist（接受清单）

- [x] Binary data is separated from business metadata.
- [x] Upload and download are authorization-gated.
- [x] Asset Version remains immutable.
- [x] Hash and size verification are required.
- [ ] S3-compatible provider adapter is implemented.
- [ ] Upload intent API is implemented.
- [ ] End-to-end upload test passes.
