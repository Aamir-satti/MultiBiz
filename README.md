# MultiBiz

MultiBiz is a multi-tenant SaaS application for managing the finances of multiple businesses through one owner login.

## Product baseline

- **Product model:** SaaS, with tenant/workspace isolation.
- **Workspace:** One owner account and one workspace in V1.
- **Businesses:** Multiple businesses per workspace, each with separate financial records.
- **Login:** One owner login in V1; team accounts are deferred.
- **Accounting:** Simplified accrual-based profit/loss with cash-flow tracking.
- **Initial market:** Pakistan-first; PKR default.
- **Stack:** React + Vite + TypeScript; Node.js + Express + TypeScript; PostgreSQL + Prisma.
- **Architecture:** Modular monolith.
- **AI assistant:** Deferred until core financial workflows are reliable.

## Core capabilities

- Consolidated and per-business dashboards.
- Customers, suppliers, accounts, categories and transactions.
- Sales invoices and purchase bills with partial/full settlement.
- Receivables, payables, due dates and overdue tracking.
- Capital contributions, withdrawals, loans and transfers.
- Profit/loss, cash-flow and business comparison reports.
- Audit history, exports and tenant-safe access control.

## Repository status

This repository is being initialized from the approved product and architecture baseline. Do not treat a feature as implemented until code and tests exist.

## Development rules

1. Implement authentication and tenant isolation before financial features.
2. Enforce tenant and business access on the server for every request.
3. Use decimal-safe monetary arithmetic; never use floating-point values for money.
4. Post multi-record financial operations in database transactions.
5. Never silently hard-delete posted financial records; use reversal/void workflows.
6. Add automated tests with every feature, especially reconciliation and authorization tests.
7. Keep secrets in environment variables; never commit credentials.
8. Build in small, reviewable phases. Do not generate the entire application in one pass.

## Documentation

See [docs/](docs/) for requirements, architecture, accounting rules, API conventions, UI guidance, testing and the phased implementation plan.
