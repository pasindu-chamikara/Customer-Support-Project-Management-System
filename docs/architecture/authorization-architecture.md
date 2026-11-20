# Pixzora — Authorization & Permissions Architecture

## 1. Multi-Tier Authorization Model

Pixzora enforces authorization across four complementary layers:
1. **Global Role (Platform Level)**: Dictates platform-wide super administration vs standard account.
2. **Organisation Scope (Tenant Level)**: Restricts access strictly to resources belonging to the user's organisation (Host vs Customer Organisation).
3. **Project Membership & Project Role**: Grants granular capabilities (Manager, Contributor, Reviewer, Customer Viewer) strictly within assigned projects.
4. **Resource-Level Policy**: Fine-grained rules governing entity state (e.g., ticket closure approvals, internal comment visibility).

---

## 2. Defined Roles

### A. Internal Roles (Host Organisation)
1. `SUPER_ADMIN`: Full system control across all tenants, configurations, billing, and audit logs.
2. `ADMIN`: Full operational control within the host organisation, project assignments, customer onboarding.
3. `PROJECT_MANAGER`: Full management of assigned projects, schedules, staff assignment within assigned projects, milestone reviews.
4. `BUSINESS_ANALYST`: Requirements engineering, user stories, epics, project viewing, customer-facing docs.
5. `TEAM_LEAD`: Sprint management, task estimation, peer review, code review tracking, work assignment.
6. `DEVELOPER`: Task execution, branch tracking, work submission for review, internal commenting. Cannot close tickets directly.
7. `DESIGNER`: UI/UX deliverables, design assets, task tracking, feedback review.
8. `QA_ENGINEER`: Bug reporting, verification, test case execution, acceptance testing.
9. `SUPPORT_AGENT`: Support ticket triaging, client communication, submission of fixes for review.
10. `FINANCE_BILLING`: Support agreement tracking, timesheets, rate cards, invoices.
11. `AUDITOR`: Read-only access to audit logs, compliance reports, and historical project metrics.

### B. Customer Roles (Customer Organisation)
1. `CUSTOMER_OWNER`: Primary client stakeholder, sign-off authority, billing contact, organisation user management.
2. `CUSTOMER_ADMIN`: Manages customer team members, views all customer-permitted projects, approves deliverables.
3. `CUSTOMER_MEMBER`: Interacts with customer-visible tasks, logs support tickets, submits comments.
4. `CUSTOMER_APPROVER`: Formal approver for milestones, change requests, and deliverable sign-offs.
5. `CUSTOMER_VIEWER`: Read-only view of progress, milestones, and shared documentation.
6. `EXTERNAL_GUEST`: Highly restricted, limited to specific shared documents or ticket links.

---

## 3. Central Permission Policy Engine

Rather than sprawling conditional checks like `if (user.role === 'ADMIN')`, Pixzora utilizes a permission matrix and policy middleware:

```javascript
// Example Policy Middleware usage in routes:
router.post(
  '/:projectId/work-items',
  authenticate,
  requireProjectPermission('WORK_ITEM_CREATE'),
  workItemController.create
);
```

### Policy Rules:
- **Internal Comment Guard**:
  ```javascript
  // If user is a customer, automatically enforce isInternalOnly: false
  if (user.isCustomer) {
    query.isInternalOnly = false;
  }
  ```
- **Ticket Closure Gate**:
  - Developers can transition ticket to `WORK_SUBMITTED`.
  - Only `ADMIN` or authorized `PROJECT_MANAGER` can transition ticket to `CLOSED`.
- **Support Window Guard**:
  - Customers cannot create new support tickets if `supportAgreement.endDate < now()`.
