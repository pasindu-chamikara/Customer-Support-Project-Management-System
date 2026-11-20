# Pixzora — Database Relationships & ER Architecture

```mermaid
erDiagram
    ORGANISATIONS ||--o{ USERS : "contains"
    ORGANISATIONS ||--o{ CUSTOMERS : "manages"
    ORGANISATIONS ||--o{ PROJECTS : "owns"
    ORGANISATIONS ||--o{ AUDIT_LOGS : "logs"

    CUSTOMERS ||--o{ PROJECTS : "contracted_for"
    CUSTOMERS ||--o{ SUPPORT_AGREEMENTS : "holds"
    CUSTOMERS ||--o{ CUSTOMER_CONTACTS : "has"

    PROJECTS ||--o{ PROJECT_MEMBERS : "assigns_staff"
    PROJECTS ||--o{ PROJECT_CUSTOMER_MEMBERS : "assigns_clients"
    PROJECTS ||--o{ SPACES : "contains"
    PROJECTS ||--o{ SPRINTS : "runs"
    PROJECTS ||--o{ MILESTONES : "schedules"
    PROJECTS ||--o{ SUPPORT_AGREEMENTS : "governed_by"

    SPACES ||--o{ FOLDERS : "groups"
    FOLDERS ||--o{ LISTS : "contains"
    LISTS ||--o{ WORK_ITEMS : "holds"

    WORK_ITEMS ||--o{ WORK_ITEMS : "parent_to_subtasks"
    WORK_ITEMS ||--o{ WORK_ITEM_ASSIGNEES : "assigned_to"
    WORK_ITEMS ||--o{ WORK_ITEM_COMMENTS : "has_discussions"
    WORK_ITEMS ||--o{ WORK_ITEM_ATTACHMENTS : "includes"
    WORK_ITEMS ||--o{ TIME_ENTRIES : "tracks_time"
    WORK_ITEMS ||--o| SUPPORT_TICKETS : "specialized_as"

    SUPPORT_AGREEMENTS ||--o{ SUPPORT_TICKETS : "covers"
    SUPPORT_TICKETS ||--o{ TICKET_REVIEWS : "reviewed_in"
    SUPPORT_TICKETS ||--o{ TICKET_REOPEN_REQUESTS : "reopened_by"

    USERS ||--o{ SESSIONS : "authenticates"
    USERS ||--o{ NOTIFICATIONS : "receives"
    USERS ||--o{ TIME_ENTRIES : "logs"
    USERS ||--o{ AUDIT_LOGS : "acts_in"
```

---

## Relationship Invariants & Integrity Rules

1. **Strict Customer Scoping**:
   - `customer.organisationId` must match the customer's dedicated organisation.
   - Any query executed on behalf of a customer user must join or filter through `projectCustomerMembers` to ensure the customer user was explicitly assigned to that project.
2. **Work Item Numbering Immutability**:
   - Every `workItem.itemNumber` is composed of the project's uppercase key (e.g. `PX`) and an atomic auto-increment counter per project (e.g. `PX-101`).
   - Moving a task between lists inside the same project retains the item number; moving across projects generates an audit log and aliased item reference.
3. **Internal Comment Protection**:
   - A `workItemComment` with `isInternalOnly: true` can NEVER be returned in any query executed by a user with `userType: 'CUSTOMER'`.
   - The Policy & Repository layers inject this constraint unconditionally.
4. **Support Ticket Linkage**:
   - Every `supportTicket` has a 1-to-1 relationship with its underlying `workItem` base document.
   - The `workItem` provides the scheduling, lists, assignees, and comment thread, while `supportTicket` provides SLA deadlines, review states, and closure approvals.
