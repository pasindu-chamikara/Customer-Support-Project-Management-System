# Pixzora — Master Permission Catalogue

This document defines all granular permission codes enforced by the Pixzora Policy Engine.

---

## 1. Organisation & User Management

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `ORG_VIEW` | View organization profile and public member list | All internal & customer roles |
| `ORG_UPDATE` | Update organization settings and working hours | `SUPER_ADMIN`, `ADMIN` |
| `USER_INVITE` | Invite new staff or client users | `SUPER_ADMIN`, `ADMIN` |
| `USER_MANAGE_ROLES`| Assign and revoke user roles | `SUPER_ADMIN`, `ADMIN` |
| `USER_SUSPEND` | Suspend or reactivate user accounts | `SUPER_ADMIN`, `ADMIN` |

---

## 2. Customer Management

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `CUSTOMER_VIEW` | View customer profile and assigned projects | `ADMIN`, `PROJECT_MANAGER`, `CUSTOMER_OWNER`, `CUSTOMER_ADMIN` |
| `CUSTOMER_CREATE` | Create new customer organisation profile | `SUPER_ADMIN`, `ADMIN` |
| `CUSTOMER_APPROVE`| Approve or reject pending customer registrations | `SUPER_ADMIN`, `ADMIN` |
| `CUSTOMER_UPDATE` | Edit customer organization details | `SUPER_ADMIN`, `ADMIN` |

---

## 3. Project & Membership Operations

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `PROJECT_VIEW` | View project overview, board, and progress | All assigned internal and customer roles |
| `PROJECT_CREATE` | Create new project | `SUPER_ADMIN`, `ADMIN` |
| `PROJECT_UPDATE` | Edit project details, dates, and configuration | `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER` |
| `PROJECT_DELETE` | Soft-delete or archive project | `SUPER_ADMIN`, `ADMIN` |
| `PROJECT_ASSIGN_STAFF` | Assign internal staff (Devs, QA, Designers) | `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER` |
| `PROJECT_ASSIGN_CUSTOMER` | Assign customer users to project workspace | `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER` |

---

## 4. Work Items & Workflows

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `WORK_ITEM_VIEW` | View work items (customer items or all internal) | All assigned members |
| `WORK_ITEM_CREATE` | Create Epics, Stories, Tasks, Bugs | `ADMIN`, `PROJECT_MANAGER`, `TEAM_LEAD`, `DEVELOPER`, `QA_ENGINEER` |
| `WORK_ITEM_UPDATE` | Edit title, description, estimate, due date | Author, Assignees, `PROJECT_MANAGER`, `ADMIN` |
| `WORK_ITEM_STATUS_CHANGE` | Transition task through workflow statuses | Author, Assignees, `PROJECT_MANAGER`, `ADMIN` |
| `WORK_ITEM_DELETE` | Delete or archive work item | `ADMIN`, `PROJECT_MANAGER` |
| `WORK_ITEM_ASSIGN` | Reassign work item to other members | `ADMIN`, `PROJECT_MANAGER`, `TEAM_LEAD` |

---

## 5. Support & Maintenance Management

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `TICKET_CREATE` | Log new customer support ticket | `CUSTOMER_OWNER`, `CUSTOMER_ADMIN`, `CUSTOMER_MEMBER`, `SUPPORT_AGENT`, `ADMIN` |
| `TICKET_VIEW` | View support tickets | Assigned project staff and customer members |
| `TICKET_SUBMIT_WORK` | Submit finished technical fix for review | `DEVELOPER`, `SUPPORT_AGENT` |
| `TICKET_REVIEW_WORK` | Review submitted technical fix (approve/reject) | `ADMIN`, `PROJECT_MANAGER` |
| `TICKET_CLOSE` | Grant final approval to close support ticket | `ADMIN`, authorized `PROJECT_MANAGER` (Strictly NEVER Developers) |
| `TICKET_REOPEN_REQUEST` | Request reopening of closed support ticket | `CUSTOMER_OWNER`, `CUSTOMER_ADMIN`, `CUSTOMER_MEMBER` |
| `TICKET_REOPEN_DECIDE` | Formally accept or decline reopening request | `ADMIN`, `PROJECT_MANAGER` |
| `SUPPORT_AGREEMENT_MANAGE` | Create or update support agreement dates | `SUPER_ADMIN`, `ADMIN` |

---

## 6. Collaboration & Privacy

| Permission Code | Description | Default Granted Roles |
|---|---|---|
| `COMMENT_VIEW_INTERNAL` | View internal-only comments | All Internal Staff (Strictly NEVER Customers) |
| `COMMENT_CREATE_INTERNAL` | Post internal-only comments | All Internal Staff |
| `COMMENT_CREATE_CUSTOMER` | Post customer-visible comments | All Internal Staff & Customer Members |
| `DOCUMENT_VIEW_INTERNAL` | View internal project wikis & docs | Internal Staff |
| `DOCUMENT_VIEW_CUSTOMER` | View customer-shared documents | Customer Members & Internal Staff |
| `AUDIT_LOG_VIEW` | View platform-wide or project audit logs | `SUPER_ADMIN`, `ADMIN`, `AUDITOR` |
