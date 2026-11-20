# Pixzora — Support & Maintenance Workflow

The Pixzora Support Engine enforces a strict, auditable lifecycle guaranteeing customer SLAs while preventing developers from closing tickets without administrative sign-off.

---

## 1. Complete Ticket State Diagram

```mermaid
stateDiagram-v2
    [*] --> SUBMITTED : Customer / Agent Submits Ticket
    SUBMITTED --> TRIAGED : Support Agent Reviews & Classifies
    TRIAGED --> IN_PROGRESS : Assigned to Developer
    IN_PROGRESS --> WORK_SUBMITTED : Developer Completes Fix & Submits for Review
    
    state Admin_Review_Gate {
        WORK_SUBMITTED --> REJECTED_BY_ADMIN : Admin / PM Finds Defects / Incomplete
        REJECTED_BY_ADMIN --> IN_PROGRESS : Sent Back with Review Feedback
        WORK_SUBMITTED --> APPROVED_BY_ADMIN : Admin Approves Fix
    }

    APPROVED_BY_ADMIN --> RESOLVED : Client Notified for Acceptance
    RESOLVED --> CLOSED : Client Confirms or 72hr Auto-Closure
    
    state Customer_Reopening_Gate {
        CLOSED --> REOPEN_REQUESTED : Client Requests Reopening (Within 14 Days)
        REOPEN_REQUESTED --> CLOSED : Admin Declines Request
        REOPEN_REQUESTED --> IN_PROGRESS : Admin Accepts Request
    }
```

---

## 2. Mandatory Business Rules

1. **Active Agreement Eligibility**:
   - Customer cannot submit a support ticket if `supportAgreement.endDate < currentDate`.
   - Existing tickets opened prior to expiration continue through resolution.
2. **Developer Direct-Closure Prohibition**:
   - Developers possess permission `TICKET_SUBMIT_WORK`.
   - Developers **cannot** transition a ticket to `CLOSED` or `RESOLVED`.
   - Developer submission transitions ticket to `WORK_SUBMITTED` and alerts the assigned Admin/PM.
3. **Admin Review Requirement**:
   - Admin/PM evaluates the developer's work submission, release notes, and automated test passes.
   - Approval transitions to `RESOLVED` and generates customer notification.
   - Rejection requires structured review feedback and reverts state to `IN_PROGRESS`.
4. **Reopening Window Policy**:
   - Customers may request a ticket reopen within a configurable window (default: 14 days from closure).
   - A reopen request creates a `ticketReopenRequests` record.
   - Admin must formally accept or decline the reopen request with justification.
