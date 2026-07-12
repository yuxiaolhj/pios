# PIOS API Contract V1

**中文名称：PIOS API 契约 V1**  
**Version（版本）：** 1.0.0  
**Status（状态）：** Review（审核中）  
**Architecture Reference（架构依据）：** PIOS Architecture Baseline V1.1 Accepted  
**Domain Reference（领域依据）：** PIOS Domain Model V1  
**Workflow Reference（工作流依据）：** Workflow Specification V1  
**Database Reference（数据库依据）：** Database Design V1

---

## 1. API Principles（API原则）

- JSON over HTTPS;
- resource names use canonical English business names;
- IDs are opaque UUIDs;
- mutations are commands and require an authenticated actor;
- every mutable-content request declares the exact source version;
- freeze, approval, confirmation, decision, and commitment changes are explicit commands;
- responses never expose secrets or internal storage credentials;
- all mutation requests accept an Idempotency-Key.

Base path: /api/v1

## 2. Common Headers（通用请求头）

Required for mutations:

- Authorization: Bearer token;
- Idempotency-Key: client-generated unique key;
- X-Correlation-Id: trace identifier.

Optional:

- If-Match: expected resource version for optimistic concurrency;
- X-Workspace-Id: workspace context when not encoded in the URL.

## 3. Resource Endpoints（资源端点）

| Method | Path | Purpose |
|---|---|---|
| POST | /workspaces | create Customer Workspace |
| GET | /workspaces/{workspaceId} | read Workspace |
| POST | /workspaces/{workspaceId}/organizations | create Organization |
| POST | /workspaces/{workspaceId}/stakeholders | create Stakeholder |
| POST | /workspaces/{workspaceId}/projects | create Project |
| GET | /projects/{projectId} | read Project |
| POST | /projects/{projectId}/locations | create Location |
| POST | /locations/{locationId}/carriers | create Carrier |
| POST | /projects/{projectId}/survey-activities | open Survey Activity |
| POST | /survey-activities/{activityId}/visits | record Visit |
| POST | /survey-activities/{activityId}/package-versions | create Package Version |
| POST | /package-versions/{versionId}/submit | submit for review |
| POST | /package-versions/{versionId}/approve | approve Package Version |
| POST | /package-versions/{versionId}/freeze | Freeze exact Package Version |
| POST | /projects/{projectId}/design-packages | create Design Package |
| POST | /design-package-versions/{versionId}/briefs | draft Design Brief |
| POST | /design-packages/{packageId}/designs | create Design |
| POST | /designs/{designId}/versions | create Design Version |
| POST | /design-versions/{versionId}/confirm | Design Confirmation |
| POST | /assets | register Digital Asset |
| POST | /assets/{assetId}/versions | register Asset Version |
| POST | /design-versions/{versionId}/material-assignments | assign Material |
| POST | /design-versions/{versionId}/visualizations | create Visualization |
| POST | /visualizations/{visualizationId}/runs | start Visualization Run |
| GET | /visualization-runs/{runId} | read run status |
| POST | /visualizations/{visualizationId}/approvals | record Approval |
| POST | /projects/{projectId}/decisions | record Decision |
| POST | /projects/{projectId}/change-requests | submit Change Request |
| GET | /projects/{projectId}/audit-events | read audit history |

## 4. Command Contracts（命令契约）

### 4.1 Freeze

Request includes:

- packageVersionId;
- actor;
- reason;
- accepted exception IDs;
- X-Correlation-Id;
- Idempotency-Key.

Rules:

- version must be Approved;
- exactly one Freeze may be effective for a defined scope;
- command is idempotent by key;
- response includes immutable Freeze ID and frozen version ID.

### 4.2 Design Confirmation

Request includes:

- designVersionId;
- protected content references;
- confirmed scope;
- open decisions;
- actor and confirmation reason.

Confirmation never changes survey facts or source Package Versions.

### 4.3 Visualization Run

Request includes:

- visualizationId;
- exact Design Version;
- exact scene Asset Version;
- Material Assignment IDs;
- model reference;
- Context Contract version;
- generation parameters;
- requested output class.

The server records the input manifest before dispatching work.

### 4.4 Approval

Request includes target type, target ID, target version ID, outcome, findings, actor, and evidence references.

An Approval does not overwrite output; rejection leads to a new Run or new Design Version.

## 5. Query Contracts（查询契约）

List endpoints support:

- cursor pagination;
- page size capped by server;
- status filter;
- created_at range;
- exact workspace/project scope.

Every version query returns:

- identity;
- version number and status;
- source version references;
- created/frozen metadata;
- current effective marker only when explicitly decided.

The API never uses “latest” as a semantic substitute for Frozen or Effective.

## 6. Response Envelope（响应结构）

Success:

{
  "data": {},
  "meta": {
    "requestId": "opaque",
    "correlationId": "opaque"
  }
}

Collection:

{
  "data": [],
  "meta": {
    "nextCursor": "opaque"
  }
}

Error:

{
  "error": {
    "code": "PACKAGE_VERSION_NOT_FROZEN",
    "message": "A Frozen Package Version is required.",
    "details": [],
    "requestId": "opaque",
    "correlationId": "opaque"
  }
}

Error codes are stable machine-readable identifiers. Messages are safe for users and must not expose SQL, storage keys, prompts, or credentials.

## 7. Status Codes（状态码）

- 200: successful query or command result;
- 201: resource created;
- 202: accepted for asynchronous Visualization Run;
- 400: malformed request;
- 401: missing or invalid authentication;
- 403: authenticated but unauthorized;
- 404: resource not visible or absent;
- 409: state conflict, duplicate command, or optimistic concurrency conflict;
- 422: business validation failure;
- 429: rate limit;
- 500/503: transient server or dependency failure.

## 8. Asynchronous Jobs（异步任务）

Visualization Run is asynchronous.

The create response returns:

- run ID;
- status Queued;
- submitted time;
- correlation ID;
- status URL.

Workers update status through an authenticated internal command. Completion emits an outbox event. Repeated worker delivery is idempotent by event ID and run ID.

## 9. Authentication and Authorization（认证与授权）

Authorization is checked at workspace, project, and target-object scope.

Roles are business permissions, not hard-coded UI roles. At minimum distinguish:

- workspace owner;
- project owner;
- survey recorder;
- designer;
- reviewer;
- approver;
- administrator.

A user may not approve or freeze a record without the required authority. Access denial must not reveal whether an object exists outside the caller scope.

## 10. AI Gateway Contract（AI网关契约）

AI calls go through one Model Gateway.

Each request includes:

- model reference;
- Context Contract version;
- source object and exact version IDs;
- protected content references;
- requested operation;
- output schema;
- timeout and retry policy.

Each response stores:

- model reference;
- request and response IDs;
- prompt/context hashes;
- generated result;
- safety/validation findings;
- human review status.

AI endpoints can draft or suggest. They cannot autonomously call Freeze, Approval, Confirmation, Decision, or Commitment mutation commands.

## 11. Idempotency and Concurrency（幂等与并发）

- Every mutation requires Idempotency-Key.
- Reusing a key with a different payload returns 409.
- If-Match prevents stale edits.
- Freeze, Approval, Decision, and Commitment changes are append-only.
- A retried asynchronous command returns the original command result.

## 12. Audit and Observability（审计与可观测性）

Every request records request ID, correlation ID, actor, workspace, route, result code, latency, and target references.

Every business mutation writes an audit event in the same transaction as the authoritative record. Sensitive payloads are redacted.

## 13. MVP Exclusions（MVP排除）

No active API is defined for Order, Quotation, BOM, Production Order, Factory, Installation Work Order, billing, public SaaS tenancy, or autonomous production decisions.

## 14. Acceptance Checklist（接受清单）

- [x] Resource and command boundaries map to the domain model.
- [x] Freeze, Confirmation, Approval, Decision, and Change Request are distinct.
- [x] Exact version references are mandatory.
- [x] Idempotency and optimistic concurrency are defined.
- [x] Async Visualization Run behavior is defined.
- [x] Error envelope and status codes are defined.
- [x] Auth, audit, and AI Gateway boundaries are explicit.
- [x] Later Phase APIs remain excluded.
- [ ] API Contract reviewed and Accepted by Product Owner.

## 15. Next（下一步）

Implement the first migration package and a vertical slice for Survey → Package Version → Freeze.
