# PIOS Authentication Boundary V1

**中文名称：PIOS 认证边界 V1**  
**Status（状态）：** Review（审核中）  
**Related（关联）：** API Contract V1, Provider Conformance Checklist V1

## 1. Production Identity（生产身份）

Production requests use a validated Bearer token issued by the selected identity provider.

The API must derive, not trust from the client body:

- actor ID;
- workspace memberships;
- roles and permissions;
- token expiry;
- issuer and audience.

X-Workspace-Id and X-Actor-Id are request context selectors only. They must be checked against validated token claims.

## 2. Authorization（授权）

Authorization is evaluated at:

- workspace scope;
- project scope;
- target object and exact version scope;
- action scope.

Freeze, Approval, Design Confirmation, Decision, and Commitment changes require explicit permissions.

## 3. Development Mode（开发模式）

Memory mode may use test headers for local development. Test headers must never be accepted when PIOS_PERSISTENCE=postgres or when production authentication is enabled.

## 4. Failure Behavior（失败行为）

- missing token: 401;
- invalid or expired token: 401;
- valid identity without permission: 403;
- workspace selector outside token membership: 403;
- missing required command context: 400 only after authentication succeeds.

Errors must not reveal whether an inaccessible object exists.

## 5. Provider Gate（Provider 门槛）

PostgreSQL Provider cannot become the production default until authentication middleware supplies validated actor/workspace claims and integration tests cover unauthorized, cross-workspace, and permitted command cases.

## 6. Acceptance Checklist（接受清单）

- [x] Client-supplied identity is not treated as proof of identity.
- [x] Workspace and actor claims are separated from context selectors.
- [x] Permission-sensitive commands are listed.
- [x] Development mode is isolated.
- [x] Failure statuses are defined.
- [ ] Authentication middleware is implemented.
- [ ] Authorization integration tests pass.
