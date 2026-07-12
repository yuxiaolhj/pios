# PIOS Design Handoff Contract V1

**中文名称：PIOS 设计交接契约 V1**  
**Status（状态）：** Review（审核中）  
**References（依据）：** Business Dictionary V1.1, Domain Model V1, Workflow Specification V1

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

## 2. Design Brief（设计简报）

Design Brief is derived guidance, not authoritative fact.

Every Brief field identifies:

- source version;
- original wording versus derived interpretation;
- uncertainty;
- AI-generated content;
- reviewer and review status.

AI may draft the Brief. A human must accept the handoff before design starts.

## 3. Handoff States（交接状态）

Draft → Review → Approved → Frozen → Superseded

Design start requires:

- an Approved or Frozen Design Package Version;
- explicit designer acknowledgement;
- no unresolved blocking exception;
- exact source references.

## 4. Change Rules（变更规则）

A changed Frozen source creates a new Design Package Version or an explicit no-impact decision. Existing handoffs are never rewritten.

## 5. Acceptance Checklist（接受清单）

- [x] Frozen source versions are mandatory.
- [x] Design Brief is derived and labeled.
- [x] AI and human responsibilities are separated.
- [x] Protected content and open questions are explicit.
- [x] Handoff states are defined.
- [ ] Design Package API is implemented.
- [ ] Design Handoff UI is implemented.
