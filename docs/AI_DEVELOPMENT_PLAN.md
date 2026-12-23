# MultiBiz — Phased AI Development Plan

Use an AI coding agent as an implementation assistant, not as an unsupervised architect. Work in small phases and inspect diffs/tests after each phase. Do not ask the agent to generate the whole SaaS application in one prompt.

## Phase 0 — Repository inspection and engineering plan
Read all docs. Inspect repository state, report existing code and propose a file-by-file implementation plan. Do not overwrite existing work. Identify ambiguities and dependency versions.

## Phase 1 — Project foundation
Set up TypeScript frontend (React/Vite) and backend (Node/Express), linting, formatting, environment validation, health endpoint, Docker Compose PostgreSQL and CI. Verify clean install and test commands.

## Phase 2 — Database and authentication
Implement Prisma schema, migrations, owner registration/login, secure password hashing and session/token lifecycle. Create one workspace per owner. Test authentication and workspace isolation.

## Phase 3 — Business and master data
Implement businesses, accounts, parties and categories with tenant-scoped APIs and UI. Add validation and authorization tests.

## Phase 4 — Financial core
Implement direct transactions, invoices, bills, payment records, allocations, outstanding balances, reversals and idempotency. Add decimal-safe domain services and reconciliation tests before dashboard work.

## Phase 5 — Capital, loans and transfers
Implement capital movements, loan records/movements and atomic same-currency transfers. Test P&L and consolidated cash treatment.

## Phase 6 — Dashboards and reports
Implement business and consolidated dashboards, profit/loss, cash flow, receivables and payables with explicit currency and date scopes. Reconcile report outputs against fixtures.

## Phase 7 — UX hardening and exports
Responsive behavior, accessibility, filters, pagination, CSV export, audit logs, error states and security review.

## Phase 8 — Deployment readiness
Production environment configuration, migrations, backups, restore test, monitoring, rate limits, HTTPS, secrets management and release checklist.

## Phase 9 — AI assistant (only after core release)
Add retrieval over authorized internal records with strict tenant filtering, citations/record links and clear distinction between retrieved facts and generated suggestions. Internet search must be separately identified. The assistant must never create, modify or delete financial records without explicit confirmation and a validated structured action. Do not send sensitive financial records to third-party models without a deliberate privacy decision.

## Working prompt template
"Read README.md and every relevant file in docs/. Inspect the current implementation before editing. Implement only [one phase/task]. Preserve existing behavior. Enforce workspace/business isolation on the server. Use decimal-safe money handling and database transactions for financial posting. Add unit, integration and API tests. Run the relevant tests and report exact commands/results, changed files, unresolved risks and any documentation updates. Do not claim completion for unrun tests. Do not overwrite unrelated files."
