# MultiBiz — Database Design

## 1. Conventions
Use PostgreSQL. Primary keys are UUIDs. Store money as NUMERIC(19,4) plus an ISO currency code; never use floating point. Store timestamps in UTC and business dates as DATE. Every tenant-owned row carries workspace_id. Business-specific records also carry business_id.

## 2. Core entities

### users
id, email (unique), password_hash, full_name, status, created_at, updated_at.

### workspaces
id, owner_user_id (unique FK users), name, created_at, updated_at.

### businesses
id, workspace_id FK, name, legal_name, email, phone, address, base_currency, opening_date, status, created_at, updated_at.

### financial_accounts
id, workspace_id, business_id, name, type (CASH/BANK/WALLET), currency, opening_balance NUMERIC(19,4), opening_date, status, created_at, updated_at.

### parties
id, workspace_id, business_id, type (CUSTOMER/SUPPLIER/BOTH), name, email, phone, address, notes, status, created_at, updated_at.

### categories
id, workspace_id, business_id nullable for workspace defaults, name, kind (INCOME/EXPENSE), parent_id nullable, is_system, status.

### financial_documents
id, workspace_id, business_id, party_id, document_type (SALES_INVOICE/PURCHASE_BILL), document_number, issue_date, due_date, currency, subtotal, discount_total, tax_total, total, status (DRAFT/POSTED/VOID), notes, created_at, updated_at.

### document_items
id, workspace_id, business_id, document_id, description, category_id, quantity NUMERIC(19,4), unit_price NUMERIC(19,4), discount_amount, tax_amount, line_total, sort_order.

### payments
id, workspace_id, business_id, party_id nullable, account_id, direction (RECEIVED/MADE), payment_date, amount, currency, reference, notes, status (POSTED/REVERSED), idempotency_key, created_at.

### payment_allocations
id, workspace_id, business_id, payment_id, document_id, amount, created_at. Enforce same tenant/business/currency in service logic and database constraints where feasible.

### direct_transactions
id, workspace_id, business_id, account_id, category_id, direction (INCOME/EXPENSE), transaction_date, amount, currency, party_id nullable, reference, description, status, idempotency_key, created_at.

### capital_movements
id, workspace_id, business_id, account_id, direction (CONTRIBUTION/WITHDRAWAL), amount, currency, movement_date, description, status.

### loans
id, workspace_id, business_id, lender_name, direction (BORROWED/LENT), principal, currency, start_date, status, notes.

### loan_movements
id, workspace_id, business_id, loan_id, account_id, movement_type (DISBURSEMENT/PRINCIPAL_REPAYMENT/INTEREST), amount, movement_date, status.

### transfers
id, workspace_id, source_business_id, destination_business_id, source_account_id, destination_account_id, amount, currency, transfer_date, reference, status, created_at. V1 transfer must be same currency; cross-currency transfers are deferred.

### audit_logs
id, workspace_id, actor_user_id, entity_type, entity_id, action, before_json, after_json, created_at, request_id.

## 3. Relationships
- User 1—1 Workspace.
- Workspace 1—many Businesses.
- Business 1—many Accounts, Parties, Categories, Documents, Payments and Transactions.
- Document 1—many Document Items.
- Payment many—many Documents through Payment Allocations.
- Business 1—many Capital Movements, Loans and Transfers.
- Workspace 1—many Audit Logs.

## 4. Integrity and indexing
- Add indexes on workspace_id, business_id, date fields, status and commonly filtered foreign keys.
- Unique constraints: user email; (business_id, document_type, document_number); idempotency keys scoped by workspace and operation.
- Amounts must be positive; direction determines sign/effect.
- Prevent allocation totals exceeding payment amount or document outstanding using transactional service logic with row locking.
- Foreign keys should generally restrict deletion of referenced financial records.
- Use soft archive for master data. Posted financial events are reversed, not hard-deleted.
- Every query must scope by authenticated workspace. Do not rely only on globally unique UUIDs for authorization.

## 5. Posting model
Use domain services to create the document/payment/allocation/account effects atomically. Prefer immutable posting events or a ledger table if needed to make balances auditable. Do not maintain balances through untraceable client-side arithmetic. Derive balances from posted movements or maintain cached balances that can be reconciled to immutable movements.

## 6. Migration note
Review this schema with the accounting rules before the first production migration. Add database-level constraints for all invariants that can be expressed safely in SQL.
