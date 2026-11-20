# Pixzora Platform

> **Full-Scale Project Management, Work Management & Customer Support SaaS Platform**  
> Inspired by Jira and ClickUp with a dedicated Customer Project Workspace and Support Management System.

---

## Architecture Overview

Pixzora is architected as a **Modular Monolith** containing:
- **`client/`**: React, Vite, Tailwind CSS, React Router, TanStack Query, Zustand.
- **`server/`**: Node.js, Express, MongoDB, Mongoose, Socket.IO, Zod validation, structured Winston logging.
- **`docs/`**: Comprehensive architectural, database, workflow, API, and permissions documentation.

### Key Architectural Documents
- [System Overview](docs/architecture/system-overview.md)
- [Module Architecture](docs/architecture/module-architecture.md)
- [Data Architecture](docs/architecture/data-architecture.md)
- [Authorization & Permissions](docs/architecture/authorization-architecture.md)
- [Notification & Outbox System](docs/architecture/notification-architecture.md)
- [Security Architecture](docs/architecture/security-architecture.md)
- [Database Collections](docs/database/collections.md)
- [Database Relationships (ERD)](docs/database/relationships.md)
- [Database Indexes](docs/database/indexes.md)
- [Support Lifecycle Workflow](docs/workflows/support-workflow.md)
- [API Conventions](docs/api/api-conventions.md)
- [Master Permission Catalogue](docs/permissions/permission-catalogue.md)
- [Development Roadmap](docs/development/roadmap.md)
- [Phase Completion Checklist](docs/development/phase-checklist.md)

---

## Quick Start & Local Development

### 1. Prerequisites
- Node.js >= 20.x (Node 22 recommended)
- npm >= 10.x
- MongoDB >= 6.x

### 2. Setup Environment Variables
```bash
cp .env.example .env
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Servers
```bash
# Run both Backend API and Frontend SPA concurrently
npm run dev

# Or run individually:
npm run dev:server   # Starts Express API at http://localhost:5000
npm run dev:client   # Starts Vite SPA at http://localhost:3000
```

### 5. Run Automated Tests
```bash
npm run test
```

---

## Health Check Endpoints
- **Liveness Probe**: `GET http://localhost:5000/api/v1/health`
- **Readiness Probe**: `GET http://localhost:5000/api/v1/health/ready` (includes database connectivity status)

---

## License
Proprietary — All rights reserved.
