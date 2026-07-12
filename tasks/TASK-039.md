# TASK-039 — Site Photo Upload Flow（现场照片上传流程）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-033, TASK-034, TASK-037

## Outcome

Visit UI now supports:

1. choose an image;
2. request a signed upload intent;
3. upload bytes directly to object storage;
4. register the resulting Asset Version.

## Boundary

Workspace ID and Asset ID are temporary development inputs. Production identity comes from JWT claims, and Asset ID creation plus Visit-to-Asset persistence remain next integration steps.
