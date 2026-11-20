# Pixzora — System Overview & Architecture Design

## 1. Executive Summary

**Pixzora** is an enterprise-grade, multi-audience Project Management, Work Management, Agile Development, Customer Collaboration, and Support Management Platform. Inspired by Jira and ClickUp, Pixzora uniquely bridges internal software engineering / delivery operations with an advanced, secure customer workspace and formal support agreement lifecycle.

---

## 2. High-Level Architectural Pattern: Modular Monolith

Pixzora is architected as a **Modular Monolith** in a single Git repository containing decoupled frontend (`client/`) and backend (`server/`) workspaces.

```
pixzora-platform/
├── client/                     # React + Vite + Tailwind SPA
├── server/                     # Node.js + Express + Mongoose API & Workers
├── docs/                       # Architectural specifications & system guides
├── scripts/                    # DevOps, database migrations & seeding scripts
├── .github/                    # CI/CD workflows and automation
├── package.json                # Monorepo root with npm workspaces
├── README.md                   # System documentation & runbooks
├── .env.example                # Canonical environment template
└── .gitignore                  # Git ignore rules
```

### Architectural Principles:
1. **Single Deployable Unit with High Cohesion**: Avoid premature microservices complexity while enforcing strict domain isolation inside `server/src/modules/`.
2. **In-Process Domain Event Bus**: Modules communicate via structured domain events (`EventEmitter2` or Node's `EventEmitter`) and well-defined service interfaces.
3. **Dual-Experience Unified Core**: Both the **Internal Workspace** (staff, project managers, QA, developers, admins) and the **Customer Workspace** (client stakeholders, approvers, viewers) share common domain engines (work items, documents, workflows) with strict context-aware authorization boundaries.
4. **Data Isolation & Visibility Boundaries**: Customer accounts are strictly scoped to their own organisation and explicitly authorized projects. Internal discussions, internal time estimates, and staff-only notes are strictly partitioned at the database query level.

---

## 3. High-Level System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  +-------------------------------------+   +------------------------------------+ |
|  |     INTERNAL WORKSPACE (SPA)       |   |      CUSTOMER WORKSPACE (SPA)      | |
|  |  React, Vite, TanStack Query,      |   |   React, Vite, TanStack Query,     | |
|  |  Zustand, Tailwind CSS, Headless UI|   |   Zustand, Tailwind, Portal Views  | |
|  +-------------------------------------+   +------------------------------------+ |
+------------------------------------------+----------------------------------------+
                                           | HTTPS / WSS
                                           v
+-----------------------------------------------------------------------------------+
|                                 EDGE & REVERSE PROXY                              |
|                       TLS Termination, Rate Limiting, NGINX                       |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                             BACKEND CORE (EXPRESS.JS)                             |
|  +-----------------------------------------------------------------------------+  |
|  | HTTP & WebSocket Middleware: Helmet, CORS, Cookie-Session, RBAC Policy,     |  |
|  | Correlation ID, Rate Limiter, Centralized Error Handling                    |  |
|  +-----------------------------------------------------------------------------+  |
|                                                                                   |
|  +------------------------ MODULAR DOMAIN MODULES ---------------------------+  |
|  | [Auth & Identity]     [Organisation & Teams]      [Roles & Permissions]   |  |
|  | [Customer Accounts]   [Projects & Membership]     [Portfolios & Spaces]   |  |
|  | [Work Items Engine]   [Workflow Engine]           [Agile & Sprints]       |  |
|  | [Support & SLA]       [Comments & Collab]         [Documents & Wiki]      |  |
|  | [Time & Scheduling]   [Notifications & Outbox]    [Audit & Analytics]     |  |
|  +-----------------------------------------------------------------------------+  |
|                                           |                                       |
|  +------------------------- APPLICATION SERVICES ----------------------------+  |
|  |  Event Bus  |  Transactional Outbox  |  Background Worker  |  File Storage |  |
|  +-----------------------------------------------------------------------------+  |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                                PERSISTENCE LAYER                                  |
|  MongoDB Cluster (`pixzora_platform`)                                             |
|  - Relational referencing with selective embedding                                |
|  - Multi-document ACID transactions for critical status/billing/closure steps    |
|  - Compound & TTL indexes for fast querying & automatic expiration                |
+-----------------------------------------------------------------------------------+
```

---

## 4. Key Subsystems & Boundaries

1. **Authentication & Identity Subsystem**: Secure HTTP-only cookies, session revocation, argon2id password hashing, account activation/suspension, and CSRF protection.
2. **Authorization & RBAC Subsystem**: Unified policy middleware checking global, organisation, project, and resource-level permissions before any service execution.
3. **Work Management Core**: Hierarchical work items (Epics, Stories, Tasks, Bugs, Support Tickets) organized into Spaces, Folders, and Lists, powered by a configurable Workflow Engine.
4. **Dedicated Customer Workspace**: Isolated portal allowing client review, ticket creation, milestone approvals, deliverables acceptance, and collaboration on customer-facing items without exposing internal conversations.
5. **Support & Maintenance Subsystem**: Support agreements with SLA dates, ticket numbering, review-before-close workflows (Developers submit -> Admin approves closure), and formal reopening policies.
6. **Notification & Outbox Subsystem**: Guaranteed delivery pipeline using the Transactional Outbox pattern, persistent in-app notifications, Socket.IO live broadcasts, and email dispatchers.
7. **Audit & Compliance Engine**: Append-only audit logging capturing security, assignment, permission, status, and financial/support date changes.
