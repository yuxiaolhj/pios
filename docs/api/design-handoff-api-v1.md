# Design Handoff API V1（设计交接 API V1）

**Project（项目）：** PIOS  
**Status（状态）：** Review（审核中）  
**Source of truth（唯一真源）：** GitHub `yuxiaolhj/pios`  
**Related contract（关联契约）：** [Design Handoff Contract V1（设计交接契约 V1）](../design/design-handoff-contract-v1.md)

## 1. Scope（范围）

This document defines the development-mode HTTP contract for creating a Design Package and its AI Design Brief. It does not authorize a production PostgreSQL rollout. The default runtime remains `PIOS_PERSISTENCE=memory`.

The API accepts only exact Frozen Package Version IDs. A Brief is derived guidance; it never replaces authoritative customer content.

## 2. Authentication and scope（身份与范围）

When `PIOS_PERSISTENCE=postgres`:

- The authenticated actor is `request.auth.sub` from the verified JWT. A client-supplied `actorId` is ignored/rejected.
- `X-Workspace-Id` is required on every endpoint.
- The workspace must be present in the JWT workspace memberships.
- The project must be present in the JWT project memberships.
- Brief creation re-checks project membership using the Design Package's stored project.
- Persistent reads and writes are scoped by workspace and project.

Memory mode is intentionally permissive for local development and does not represent production authorization behavior.

## 3. Create Design Package（创建设计资料包）

### Request

`POST /projects/:projectId/design-packages`

Headers:

- `Content-Type: application/json`
- `X-Workspace-Id: <workspace-id>`

Body:

```json
{
  "sourceVersionIds": ["package-version-001"],
  "intendedDesignerId": "designer-001",
  "scope": "Kitchen renovation design handoff",
  "protectedContent": {
    "customerWording": "Keep the existing window."
  }
}
```

Required fields:

- `sourceVersionIds`: non-empty IDs of exact Frozen Package Versions;
- `intendedDesignerId`: non-empty designer identity;
- `scope`: non-empty handoff scope;
- `protectedContent`: optional customer content that must be preserved verbatim.

### Response

Development mode returns a created Draft record:

```json
{
  "id": "design-package-uuid",
  "projectId": "project-001",
  "sourceVersionIds": ["package-version-001"],
  "intendedDesignerId": "designer-001",
  "scope": "Kitchen renovation design handoff",
  "protectedContent": {
    "customerWording": "Keep the existing window."
  },
  "status": "draft",
  "createdAt": "2026-07-13T00:00:00.000Z"
}
```

The record is not Approved or Frozen by this endpoint. Human review and freeze remain separate actions.

## 4. Create AI Design Brief（创建 AI 设计简报）

### Request

`POST /design-packages/:packageId/briefs`

Headers:

- `Content-Type: application/json`
- `X-Workspace-Id: <workspace-id>`

Body:

```json
{
  "sourceVersionIds": ["package-version-001"],
  "originalContent": {
    "customerWording": "Keep the existing window."
  },
  "derivedSummary": "Preserve the existing window in the design proposal.",
  "openQuestions": ["Confirm sill height during design review."]
}
```

Required fields:

- `sourceVersionIds`: non-empty exact Frozen Package Version IDs;
- `originalContent`: original content stored separately and preserved verbatim;
- `derivedSummary`: non-empty AI-derived guidance;
- `openQuestions`: optional uncertainty list.

### Response

```json
{
  "id": "design-brief-uuid",
  "designPackageId": "design-package-uuid",
  "sourceVersionIds": ["package-version-001"],
  "originalContent": {
    "customerWording": "Keep the existing window."
  },
  "derivedSummary": "Preserve the existing window in the design proposal.",
  "openQuestions": ["Confirm sill height during design review."],
  "status": "draft",
  "aiGenerated": true,
  "createdAt": "2026-07-13T00:00:00.000Z"
}
```

`aiGenerated` is server-controlled and always `true` for this record type. The client cannot turn it off.

## 5. Rejection rules（拒绝规则）

The API must reject:

| Condition（条件） | Error（错误） |
|---|---|
| No verified JWT subject in PostgreSQL mode | `IDENTITY_CONTEXT_REQUIRED` |
| Missing `X-Workspace-Id` in PostgreSQL mode | `WORKSPACE_CONTEXT_REQUIRED` |
| Workspace not in JWT memberships | `WORKSPACE_ACCESS_DENIED` |
| Project not in JWT memberships | `PROJECT_ACCESS_DENIED` |
| Empty `sourceVersionIds` | `FROZEN_SOURCE_REQUIRED` |
| Empty package designer or scope | `DESIGN_PACKAGE_FIELDS_REQUIRED` |
| Empty Brief `derivedSummary` | `DERIVED_SUMMARY_REQUIRED` |
| Unknown package ID | `DESIGN_PACKAGE_NOT_FOUND` |
| Explicit PostgreSQL provider without PostgreSQL persistence | `DESIGN_HANDOFF_POSTGRES_REQUIRES_POSTGRES_PERSISTENCE` |
| PostgreSQL provider selected before wiring is complete | `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY` |

Errors are explicit failures. The service must not silently fall back from PostgreSQL to memory.

## 6. Immutability and responsibility（不可变性与职责）

- Frozen source content and customer-protected content are never rewritten by AI.
- AI may draft summaries and questions; it may not approve, freeze, or decide effective versions.
- A change to a Frozen source creates a new Design Package Version or an explicit no-impact decision.
- Design start requires human acknowledgement after the handoff is reviewed.
- This API currently provides creation only; approval, freeze, and designer readiness remain separate workflow actions.

## 7. Acceptance checklist（验收清单）

- [x] Request and response shapes are explicit.
- [x] Workspace and project authorization behavior is explicit.
- [x] Actor identity is server-derived in PostgreSQL mode.
- [x] Frozen source and protected-content rules are explicit.
- [x] Provider gate and no-fallback behavior are explicit.
- [ ] Real JWT/JWKS + PostgreSQL end-to-end verification remains pending.
