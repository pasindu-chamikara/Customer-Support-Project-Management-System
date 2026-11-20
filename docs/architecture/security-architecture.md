# Pixzora — Security Architecture & Guidelines

## 1. Core Security Principles

Security in Pixzora is non-negotiable and applied at every architectural layer.

---

## 2. Authentication & Credential Security

1. **Password Hashing**: Passwords hashed using **argon2id** (or high-cost bcrypt with salt rounds >= 12).
2. **Session Storage**:
   - Authentication tokens issued strictly via **HTTP-only, Secure, SameSite=Strict** cookies.
   - Tokens are **never** stored in browser `localStorage` or `sessionStorage` (preventing XSS credential extraction).
3. **Session Revocation**:
   - Active sessions tracked in `sessions` collection with user-agent, IP, and timestamp.
   - Allows instant remote logout ("Sign out of all devices") and administrative session kill.
4. **Brute Force Protection**:
   - Rate limiting on `/api/v1/auth/login`, `/api/v1/auth/register`, and `/api/v1/auth/forgot-password` via `express-rate-limit`.

---

## 3. Data Protection & Attack Mitigation

1. **Cross-Site Scripting (XSS)**:
   - React automatically escapes rendered strings.
   - Rich text inputs (descriptions, comments) sanitized with `DOMPurify` / `sanitize-html` before persistence.
2. **Cross-Site Request Forgery (CSRF)**:
   - SameSite cookie policies combined with custom headers (`X-Requested-With` or CSRF token verification for mutation requests).
3. **NoSQL Injection**:
   - Strict Zod schemas validating types, disallowing unexpected operators (`$where`, `$ne`, `$gt` within client payloads).
   - Use Mongoose strongly-typed casting.
4. **Security Headers**:
   - Integrated `helmet` with Content Security Policy (CSP), HSTS, and X-Frame-Options.
5. **CORS Allowlist**:
   - Dynamic validation matching designated client origin, prohibiting wildcard `*` with credentials.

---

## 4. File Upload & Download Security

1. Private storage by default. Direct public URLs to file system roots are prohibited.
2. Strict MIME type verification using magic number header inspection (not relying on client-supplied extension).
3. File downloads authenticated via scoped, short-lived signed download tokens.
4. Storage isolates uploaded files away from web server executable roots.
