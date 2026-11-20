# Pixzora — Project Lifecycle Workflow

```mermaid
stateDiagram-v2
    [*] --> PLANNING : Project Created by Admin / PM
    PLANNING --> ACTIVE : Scope Defined & Staff Assigned
    ACTIVE --> ON_HOLD : Blocked by Client / Contract Revision
    ON_HOLD --> ACTIVE : Resumed
    ACTIVE --> COMPLETED : All Milestones Delivered & Sign-off Received
    COMPLETED --> ARCHIVED : Retention Period Elapsed
    ACTIVE --> CANCELLED : Terminated
    CANCELLED --> ARCHIVED
```

---

## Stage Definitions & Invariants

1. **PLANNING**:
   - Initial project parameters defined: Name, Project Key (e.g. `PX`), Customer Association, Project Manager.
   - Spaces, Folders, and Lists structured.
   - Internal staff not yet assigned; customer access disabled.
2. **ACTIVE**:
   - Staff assigned with specific project roles (Developers, QA, Designers, PM).
   - Customer users invited/assigned to the customer portal view.
   - Sprints, Kanban boards, and work items actively managed.
   - Support agreement attached if ongoing SLA warranty applies.
3. **ON_HOLD**:
   - Work items locked from in-progress transitions.
   - Notification sent to project members and customer admins.
4. **COMPLETED**:
   - All critical deliverables signed off.
   - Remaining open tasks converted or cancelled.
   - Support agreements transition into operational maintenance mode.
5. **ARCHIVED**:
   - Read-only across both internal and customer workspaces.
   - Kept for historical audit and compliance.
