# MultiBiz — Software Requirements Specification

**Version:** 1.0.0  
**Status:** Approved baseline for V1

## 1. Purpose

MultiBiz is a multi-tenant SaaS web application that allows a business owner to manage multiple businesses using one login. It provides separate financial records for each business and consolidated reporting across the owner's workspace.

## 2. Product scope

### In scope for V1
- Owner registration, authentication, session management and profile settings.
- One workspace per owner; multiple businesses within that workspace.
- Business profile, base currency and opening balances.
- Customers and suppliers.
- Cash, bank and wallet accounts.
- Income and expense categories.
- Direct income and expense transactions.
- Sales invoices and purchase bills.
- Full and partial payments, payment allocations and unallocated advances.
- Receivables, payables, due dates and overdue status.
- Capital contributions/withdrawals, loans and repayments.
- Transfers between accounts and businesses.
- Consolidated and business-level dashboards.
- Date/business filters and basic weekly, monthly and annual reports.
- CSV export of authorized data.
- Audit trail for financially significant actions.

### Deferred
- Multiple staff roles and granular permissions.
- Inventory, payroll, tax filing and statutory accounting.
- Multi-currency consolidation and foreign-exchange gains/losses.
- Bank integrations and automatic transaction imports.
- AI assistant and internet search.
- Native mobile applications.

## 3. User and tenancy model

V1 has one owner login per workspace. A workspace can contain multiple businesses. Every business-owned record must be linked to a workspace and, where applicable, a business. The backend must derive the authenticated workspace from the session; it must never trust a client-supplied workspace ID.

## 4. Functional requirements

### Authentication
- Register and authenticate an owner securely.
- Hash passwords using a modern password-hashing algorithm.
- Support logout and secure session/token lifecycle.
- Protect all private APIs.

### Business management
- Create, view, edit and archive businesses.
- Store business name, contact details, address, base currency and opening date.
- Allow switching between consolidated and individual-business views.
- Prevent cross-workspace access.

### Parties and accounts
- Maintain customers and suppliers.
- Maintain cash/bank/wallet accounts with opening balances.
- Archive records without breaking historical transactions.

### Financial records
- Record direct income and direct expenses.
- Create and post sales invoices and purchase bills.
- Support multiple line items, discounts and due dates.
- Record received and made payments.
- Allocate payments partially or fully to eligible invoices/bills.
- Show outstanding, paid, partially paid and overdue balances.
- Record capital, loans and internal transfers.

### Dashboards and reports
- Show income, expenses, profit/loss, cash balances, receivables and payables separately.
- Provide consolidated and per-business views.
- Support date-range filtering and weekly/monthly/annual summaries.
- Do not combine different currencies into a misleading total.
- Export only data the authenticated owner is authorized to access.

### Auditability
- Record actor, action, entity, timestamp and relevant change metadata for important financial actions.
- Posted records must be voided/reversed, not silently deleted.
- Financial history must remain traceable.

## 5. Non-functional requirements

- Tenant isolation is a release-blocking security requirement.
- Validate all inputs on the server.
- Use decimal-safe monetary values and explicit currency codes.
- Use database transactions for invoice posting, payment allocation, transfers and reversals.
- Provide pagination and server-side filtering for growing datasets.
- Use accessible, responsive interfaces.
- Store secrets only in environment variables.
- Provide database migrations and automated tests.
- Log operational errors without leaking secrets or sensitive financial data.

## 6. Acceptance criteria

V1 is not ready for production until:
- Cross-tenant read/write attempts are rejected.
- Partial-payment and allocation calculations pass reconciliation tests.
- Transfers are atomic and cannot post one side only.
- Duplicate submissions cannot double-post financial movements.
- Reports reconcile to underlying records.
- Backup restoration and production migration procedures have been tested.
