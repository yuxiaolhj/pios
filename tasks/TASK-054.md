# TASK-054 — Manifest Approval Validation（Manifest 批准校验）

**Status（状态）：** Completed（已完成）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-053, Workflow Specification V1

## Rules

A Package Version cannot enter Approved when:

- Manifest Items is empty;
- any Exception has blocking severity.

The server validates these rules at the approval command, so UI behavior cannot bypass them.

## Errors

- MANIFEST_ITEMS_REQUIRED;
- BLOCKING_EXCEPTION_UNRESOLVED.

## Next

Add richer validation results and exception resolution commands.
