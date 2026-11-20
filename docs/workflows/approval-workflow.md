# Pixzora — Approval Workflow Architecture

Pixzora supports structured multi-party approval workflows across Customer Milestones, Deliverables, Support Closures, and Timesheets.

---

## 1. Customer Deliverable & Milestone Approval

```mermaid
sequenceDiagram
    autonumber
    actor PM as Project Manager
    participant Sys as Pixzora Core
    actor Client as Customer Approver

    PM->>Sys: Submit Milestone / Deliverable for Approval
    Sys->>Sys: Validate All Blocking Work Items Completed
    Sys->>Sys: Create Approval Request Record
    Sys-->>Client: Real-Time & Email Notification
    Note over Client: Client reviews shared documents, preview URLs & demo artifacts
    alt Client Approves
        Client->>Sys: Approve Deliverable (Signature / Comments)
        Sys->>Sys: Update Milestone Status to APPROVED
        Sys-->>PM: Deliverable Acceptance Notification
    else Client Requests Changes
        Client->>Sys: Reject / Request Revisions (Detailed Feedback)
        Sys->>Sys: Update Milestone Status to REVISION_REQUIRED
        Sys-->>PM: Revisions Alert & Auto-Generate Change Request Work Item
    end
```

---

## 2. Customer Registration & Approval Pipeline

1. **Registration**: External customer signs up with email, password, and organization name.
2. **Email Verification**: User confirms address via cryptographic token sent via email.
3. **Pending Approval**: Account marked `status: 'PENDING'`, user cannot access any project data.
4. **Admin Review**: Host Admin evaluates organization validity and assigns to appropriate customer profile.
5. **Activation**: On approval, user state becomes `status: 'ACTIVE'`, triggering welcome email and portal access.
