# MultiBiz — Architecture and Product Decisions

**Version:** 1.0.0

| ID | Decision | Rationale / consequence |
|---|---|---|
| ADR-001 | Multi-tenant SaaS | The product is intended to serve multiple owners with isolated data. |
| ADR-002 | One workspace per owner in V1 | Keeps the first release manageable; workspace switching is deferred. |
| ADR-003 | Multiple businesses per workspace | Supports consolidated and per-business views. |
| ADR-004 | Single owner login in V1 | Team/member accounts are deferred. |
| ADR-005 | Simplified accrual-based P&L plus cash-flow tracking | Invoices/bills recognize income/expense; payments move cash and settle balances. |
| ADR-006 | React, Vite and TypeScript frontend | Typed component-based web client. |
| ADR-007 | Node.js, Express and TypeScript backend | One language across client and server; modular monolith. |
| ADR-008 | PostgreSQL with Prisma | Relational integrity, transactions and schema migrations. |
| ADR-009 | PKR default, one base currency per business | Multi-currency consolidation is deferred; never sum unlike currencies. |
| ADR-010 | AI assistant deferred | Financial records and access control must be reliable before AI is introduced. |

## Architectural constraints

- Every tenant-owned table must have an explicit tenant/workspace relationship.
- Business-scoped records must be checked against the authenticated workspace.
- Financial posting logic belongs in backend domain services, not React components.
- Monetary values must use decimal-safe database and application types.
- Multi-step postings must be atomic.
- Posted records must be immutable in financial effect; corrections use reversal/void records.
- API contracts and database migrations must be version-controlled.

## Open decisions before implementation

- Exact Node.js and PostgreSQL versions.
- Authentication/session strategy and token storage.
- Hosting provider, object storage and email provider.
- Tax treatment and invoice numbering requirements for the initial market.
- Whether opening balances are entered as a migration event or opening transaction.
