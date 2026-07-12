# TASK-018 — Authentication Boundary（认证边界）

**Status（状态）：** In Progress（进行中）  
**Version（版本）：** 1.0.0  
**Depends On（依赖）：** TASK-017, API Contract V1

## Outcome

Production authentication and authorization requirements are documented. Client-provided identity headers are explicitly limited to development context.

## Remaining

- select identity provider;
- implement Bearer token validation;
- populate validated actor and workspace claims;
- enforce permission checks;
- add cross-workspace authorization tests.

## Provider Impact

The PostgreSQL Provider remains non-default until these requirements and tests pass.
