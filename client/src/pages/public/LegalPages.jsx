import React from 'react';
import { companyConfig } from '../../config/companyConfig.js';

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-400">Effective Date: November 2026</p>
      </div>

      <div className="prose prose-invert prose-sm text-slate-300 space-y-6 leading-relaxed">
        <p>
          This Privacy Policy explains how {companyConfig.legalName} ("Pixzora Labs", "we", "us", or "our") handles personal and organizational information collected through our website, work management SaaS, and client portal.
        </p>

        <h3 className="text-lg font-semibold text-white">1. Information We Collect</h3>
        <p>
          We collect account data (name, work email address, company name, authentication credentials) when you register for client portal access or use our services. We also process work management artifacts, including tasks, support tickets, project requirements, and uploaded documentation.
        </p>

        <h3 className="text-lg font-semibold text-white">2. Purpose of Processing</h3>
        <p>
          Information is utilized strictly to provide software engineering services, administer client workspaces, maintain support agreements, and enforce role-based access control. We do not sell or monetize personal data.
        </p>

        <h3 className="text-lg font-semibold text-white">3. Security & Isolation</h3>
        <p>
          We employ HTTP-only cookie authentication, salted bcrypt password hashing, and database-level role isolation. Customer accounts cannot view internal engineering notes, private comments, or other client tenants without explicit administrative authorization.
        </p>

        <h3 className="text-lg font-semibold text-white">4. Inquiries</h3>
        <p>
          For privacy inquiries or data requests, please contact us at{' '}
          <a href={`mailto:${companyConfig.contact?.email}`} className="text-cyan-400 underline">
            {companyConfig.contact?.email}
          </a>.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Terms and Conditions</h1>
        <p className="text-xs text-slate-400">Effective Date: November 2026</p>
      </div>

      <div className="prose prose-invert prose-sm text-slate-300 space-y-6 leading-relaxed">
        <p>
          These Terms and Conditions govern access to and use of the {companyConfig.legalName} platform and services.
        </p>

        <h3 className="text-lg font-semibold text-white">1. Account Verification & Approval</h3>
        <p>
          Customer registrations are subject to administrative review and approval. Pixzora Labs reserves the right to verify company association and decline unverified or unauthorized account applications.
        </p>

        <h3 className="text-lg font-semibold text-white">2. Acceptable Use</h3>
        <p>
          Users agree not to attempt unauthorized penetration testing, bypass RBAC checks, or manipulate session credentials. Any such activity results in immediate revocation of portal access.
        </p>

        <h3 className="text-lg font-semibold text-white">3. Support & Service Levels</h3>
        <p>
          Formal warranty terms, SLA response timers, and deliverable sign-offs are administered according to executed Statements of Work (SOW) managed within the platform.
        </p>

        <h3 className="text-lg font-semibold text-white">4. Inquiries</h3>
        <p>
          For legal or contractual inquiries, contact{' '}
          <a href={`mailto:${companyConfig.contact?.email}`} className="text-cyan-400 underline">
            {companyConfig.contact?.email}
          </a>.
        </p>
      </div>
    </div>
  );
}
