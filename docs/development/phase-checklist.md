# Pixzora — Phase Completion Checklist & Verification Protocol

For every development phase, the team enforces this strict 10-point quality and audit protocol before advancing to subsequent work.

---

## 10-Point Verification Protocol

1. **Scope Verification**: Confirm all functional and non-functional requirements specified for the phase have been implemented.
2. **File & Structure Audit**: Ensure code is cleanly placed in its respective module directory (`server/src/modules/<name>/` or `client/src/`).
3. **Database Schema & Index Validation**: Verify Mongoose schemas, field validations, unique constraints, compound indexes, and TTL indexes.
4. **API Endpoint Verification**: Validate that all endpoints adhere to REST conventions, respond with the standardized JSON envelope, and properly use HTTP status codes.
5. **Authorization & Scope Verification**: Confirm that endpoints validate authentication and execute policy middleware. Customer users must be strictly blocked from internal resources.
6. **Automated Test Execution**: Execute unit and integration test suites using Vitest/Jest and Supertest. 100% pass rate required.
7. **Linting & Code Formatting**: Run ESLint and Prettier across frontend and backend without errors.
8. **Security Audit**: Verify that no secrets, passwords, or tokens are logged or committed. Confirm HTTP-only cookie configuration.
9. **Documentation Alignment**: Verify README and architecture documents reflect any new endpoints, schemas, or environment variables.
10. **Phase Report**: Document implemented items, created files, tests executed, and next recommended tasks.
