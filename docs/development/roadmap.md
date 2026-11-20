# Pixzora — Development Roadmap

Pixzora is delivered progressively across 11 discrete, fully tested phases.

```mermaid
flowchart TD
    P0["PHASE 0: Architecture & Planning"] --> P1["PHASE 1: Monorepo & System Foundation"]
    P1 --> P2["PHASE 2: Identity, Access & Onboarding"]
    P2 --> P3["PHASE 3: Customer & Project Workspaces"]
    P3 --> P4["PHASE 4: Core Work Management"]
    P4 --> P5["PHASE 5: Support & Maintenance"]
    P5 --> P6["PHASE 6: Notifications & Outbox"]
    P6 --> P7["PHASE 7: Agile, Planning & Time"]
    P7 --> P8["PHASE 8: Collaboration & Documents"]
    P8 --> P9["PHASE 9: Automations & Analytics"]
    P9 --> P10["PHASE 10: Integrations & Production"]
```

---

## Phase Breakdown

### Phase 0 — Architecture & Planning *(Current)*
- [x] Repository inspection
- [x] Architecture specifications and data models
- [x] Database collections, relationships, and indexing
- [x] Workflows (Projects, Support, Approvals)
- [x] API conventions and Permission catalogue
- [x] Phase checklists and roadmap

### Phase 1 — Foundation *(Immediate Next Focus)*
- Monorepo setup with npm workspaces (`client/` and `server/`)
- Backend: Express, MongoDB/Mongoose connection, structured logging (Winston), central error handling, health endpoints, environment validation
- Frontend: Vite + React, Tailwind CSS, React Router skeleton, layouts for Internal and Customer workspaces
- Automated testing configuration (Vitest/Jest, Supertest)

### Phase 2 — Identity, Roles & Permissions
- User registration, login, logout, password reset with HTTP-only cookies
- Organization & team structures
- Customer onboarding with email verification and admin approval pipeline
- Central RBAC policy engine and permission middleware

### Phase 3 — Projects & Customer Workspaces
- Project registry, portfolios, spaces, and membership assignment
- Customer organization management and project linkage
- Strict segregation of customer vs internal project views

### Phase 4 — Core Work Management
- Work items (Epics, Stories, Tasks, Bugs, Subtasks)
- Hierarchy: Spaces -> Folders -> Lists -> Work Items
- Assignees, priorities, tags, due dates, checklists
- Kanban boards & list views

### Phase 5 — Support & Maintenance Engine
- Support agreements, SLA dates, eligibility checks
- Support ticket lifecycle with developer work submission & admin review
- Internal vs customer-visible comments with strict backend enforcement
- Formal reopening request management

### Phase 6 — Notifications & Asynchronous Outbox
- Transactional Outbox pattern implementation
- Background event processor
- Socket.IO real-time notification push
- In-app notification center and email notification adapter

### Phase 7 — Agile, Scheduling & Time Tracking
- Sprints, sprint backlogs, velocity and burndown data
- Milestones and Gantt/timeline planning
- Time tracking timers, manual logs, billable flags, timesheet approvals

### Phase 8 — Collaboration & Documentation
- Rich-text project wikis and documents with version history
- Customer milestone and deliverable approvals
- Knowledge base and FAQs

### Phase 9 — Automations & Advanced Dashboards
- Low-code trigger-action automation engine
- Role-specific dashboards (Admin, PM, Developer, Customer)
- Executive reporting & performance metrics

### Phase 10 — Integrations & Production Readiness
- Webhooks, GitHub integration hooks
- Security hardening (CSP, rate-limits, penetration check)
- Containerization & deployment guides
