# Pixzora — Database Indexes Specification

To maintain sub-100ms query performance and enforce unique data constraints, the following index definitions must be registered in Mongoose schemas.

---

## 1. Unique Constraints

| Collection | Indexed Fields | Options | Purpose |
|---|---|---|---|
| `users` | `{ email: 1 }` | `{ unique: true }` | Ensure single account per email |
| `organisations` | `{ slug: 1 }` | `{ unique: true }` | URL-safe unique org workspace identification |
| `projects` | `{ organisationId: 1, key: 1 }` | `{ unique: true }` | Unique project keys per host organisation |
| `workItems` | `{ projectId: 1, itemNumber: 1 }` | `{ unique: true }` | Unique human-readable ticket numbers |
| `supportAgreements`| `{ agreementNumber: 1 }` | `{ unique: true }` | Formal contract identification |
| `projectMembers` | `{ projectId: 1, userId: 1 }` | `{ unique: true }` | Prevent duplicate staff assignment |
| `projectCustomerMembers` | `{ projectId: 1, userId: 1 }` | `{ unique: true }` | Prevent duplicate client assignment |

---

## 2. Compound Performance Indexes

| Collection | Indexed Fields | Query Pattern Optimized |
|---|---|---|
| `workItems` | `{ projectId: 1, isDeleted: 1, status: 1 }` | Project board and list queries |
| `workItems` | `{ listId: 1, order: 1 }` | List view ordered item rendering |
| `workItems` | `{ parentItemId: 1, isDeleted: 1 }` | Subtask retrieval |
| `workItemComments` | `{ workItemId: 1, isInternalOnly: 1, createdAt: -1 }` | Comment feed loading with privacy filter |
| `notifications` | `{ recipientId: 1, isRead: 1, createdAt: -1 }` | User unread notification badge & dropdown |
| `outboxEvents` | `{ status: 1, createdAt: 1 }` | Outbox worker FIFO polling queue |
| `auditLogs` | `{ targetType: 1, targetId: 1, createdAt: -1 }` | Resource audit trail inspection |
| `timeEntries` | `{ userId: 1, startedAt: -1 }` | User timesheet generation |
| `timeEntries` | `{ projectId: 1, startedAt: -1 }` | Project billing & cost reports |
| `supportTickets` | `{ supportAgreementId: 1, reviewState: 1 }` | SLA and review queue dashboards |

---

## 3. Time-To-Live (TTL) Automatic Expiration Indexes

| Collection | Indexed Field | TTL Duration | Purpose |
|---|---|---|---|
| `sessions` | `{ expiresAt: 1 }` | `expireAfterSeconds: 0` | Purge expired refresh sessions automatically |
| `emailVerifications`| `{ expiresAt: 1 }` | `expireAfterSeconds: 0` | Invalidate verification tokens after 24 hours |
| `passwordResetTokens`| `{ expiresAt: 1 }` | `expireAfterSeconds: 0` | Invalidate reset tokens after 1 hour |
