# Pixzora — Data Architecture & MongoDB Strategy

## 1. Database Identification & Naming

- **Primary Database**: `pixzora_platform`
- **Engine**: MongoDB with Mongoose ODM
- **Model Pattern**: Hybrid Reference-Oriented Model with Selective Embedding.

---

## 2. Modeling Philosophy: Reference vs. Embedding

### Avoid Anti-Patterns:
1. **No Monolithic Document**: Never embed thousands of tasks, comments, or activity logs inside a single project or workspace document (violating MongoDB's 16MB document limit and causing severe concurrency write locks).
2. **Selective Embedding**:
   - Embed data that is bounded, strictly coupled in lifecycle, and always queried with the parent (e.g., Checklist items within a Work Item, Subtask light references, reaction counts).
   - Reference data that grows unbounded or requires independent querying, filtering, pagination, and access control (e.g., Comments, Work Items, Time Entries, Audit Logs, Attachments).

---

## 3. Data Tier Partitioning & Tenancy Model

Pixzora supports an **Organisation-Partitioned Model**:
- Internal Workspace: Owned by the Host Organisation (ID: `org_pixzora_host`).
- Customer Organisations: Each client belongs to an isolated Customer Organisation entity (`org_type: 'CUSTOMER'`).
- Every multi-tenant entity stores:
  - `organisationId` (references `organisations`)
  - `projectId` (where project-scoped, references `projects`)
- Repository queries automatically apply tenant & project filters:
  ```javascript
  // Example base query enforcement
  const baseQuery = { organisationId: context.organisationId, isDeleted: false };
  ```

---

## 4. Concurrency, Consistency & Transactions

- **Mongoose ACID Transactions**: Multi-document operations requiring atomicity use MongoDB Client Sessions:
  - Support ticket final closure and agreement SLA consumption.
  - Project deletion/archiving with cascading relationship state updates.
  - Outbox event writing alongside core entity mutation.
- **Optimistic Concurrency Control**: High-contention entities (e.g., Work Items, Sprints) use a version key (`__v`) to guard against concurrent conflicting writes.
- **Soft Deletion Pattern**: Core domain entities implement `isDeleted: Boolean` and `deletedAt: Date` to prevent catastrophic data loss and maintain audit integrity.

---

## 5. Indexing Architecture Strategy

1. **Unique Indexes**:
   - `users.email` (lowercased)
   - `supportTickets.ticketNumber` (scoped per project or globally formatted `PX-TICK-XXXX`)
   - `organisations.slug`
   - `projects.key` (e.g., `PIX`, `ALPHA`)
2. **Compound Query Indexes**:
   - `{ projectId: 1, status: 1, type: 1 }` on `workItems`
   - `{ workItemId: 1, isInternalOnly: 1, createdAt: -1 }` on `comments`
   - `{ recipientId: 1, isRead: 1, createdAt: -1 }` on `notifications`
   - `{ targetType: 1, targetId: 1, createdAt: -1 }` on `auditLogs`
3. **Time-To-Live (TTL) Indexes**:
   - `sessions.expiresAt` -> automatically purge expired sessions.
   - `passwordResetTokens.expiresAt` -> expire unused password reset tokens after 1 hour.
   - `emailVerifications.expiresAt` -> expire verification tokens after 24 hours.
