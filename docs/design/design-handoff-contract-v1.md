# PIOS Design Handoff Contract V1

**中文名称：PIOS 设计交接契约 V1**  
**Status（状态）：** Review（审核中）  
**References（依据）：** Business Dictionary V1.1, Domain Model V1, Workflow Specification V1, Architecture Baseline V1.1 Accepted

## 1. Input（输入）

A Design Package is created only from exact Frozen Package Versions.

Required handoff data:

- Project and intended designer;
- exact Frozen source Package Version IDs;
- Location and Carrier scope;
- customer-confirmed content;
- requirements and constraints;
- accepted exceptions;
- required outputs and deadlines;
- open questions;
- protected content;
- creator, reviewer, and timestamps.

Empty `sourceVersionIds` is invalid and must be rejected by API validation and PostgreSQL constraints.

## 2. Design Brief（设计简报）

Design Brief is derived guidance, not authoritative fact.

Every Brief field identifies:

- source version;
- original wording versus derived interpretation;
- uncertainty;
- AI-generated content;
- reviewer and review status.

`originalContent` is stored separately and preserved verbatim. `derivedSummary` and `openQuestions` are derived fields. PostgreSQL enforces `ai_generated = true` for this record type.

AI may draft the Brief. A human must accept the handoff before design starts.

## 3. Authorization（授权）

In PostgreSQL mode:

- actor identity comes from JWT `request.auth.sub`; client `actorId` is not accepted;
- `X-Workspace-Id` is required;
- workspace must be present in JWT workspace memberships;
- Design Package creation requires Project membership for the route `projectId`;
- Design Brief creation re-checks the Project membership from its Design Package;
- all persistent reads must be scoped by Workspace and Project.

Missing or invalid context is rejected with explicit errors such as `IDENTITY_CONTEXT_REQUIRED`, `WORKSPACE_ACCESS_DENIED`, and `PROJECT_ACCESS_DENIED`.

Memory mode remains permissive for local development.

## 4. Handoff States（交接状态）

Draft → Review → Approved → Frozen → Superseded

Design start requires:

- an Approved or Frozen Design Package Version;
- explicit designer acknowledgement;
- no unresolved blocking exception;
- exact source references.

## 5. Persistence and Provider Gate（持久化与 Provider 安全门）

The PostgreSQL schema is introduced by `0004_design_handoff.sql` with:

- `design_packages`;
- `design_briefs`;
- workspace/project scope fields;
- protected content and audit fields;
- non-empty source-version constraints.

`PIOS_PERSISTENCE=memory` remains the default. PostgreSQL Design Handoff mode requires explicit `PIOS_DESIGN_HANDOFF_PROVIDER=postgres` and `PIOS_PERSISTENCE=postgres`. Until real Provider wiring and integration tests are complete, module startup fails with `DESIGN_HANDOFF_POSTGRES_WIRING_NOT_READY` rather than silently using memory.

## 6. Change Rules（变更规则）

A changed Frozen source creates a new Design Package Version or an explicit no-impact decision. Existing handoffs are never rewritten.

## 7. Acceptance Checklist（接受清单）

- [x] Frozen source versions are mandatory.
- [x] Empty source-version lists are rejected.
- [x] Design Brief is derived and labeled.
- [x] AI and human responsibilities are separated.
- [x] Protected content and open questions are explicit.
- [x] Handoff states are defined.
- [x] Design Package API is implemented in development mode.
- [x] Design Handoff UI is implemented in development mode.
- [x] PostgreSQL schema and scoped repository adapter are prepared.
- [ ] Real JWT/JWKS + PostgreSQL Provider wiring is enabled.
- [ ] CI run and end-to-end authorization verification are complete.
