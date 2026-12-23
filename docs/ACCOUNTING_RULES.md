# MultiBiz — Accounting Rules

## 1. Accounting model
V1 uses simplified accrual recognition for profit/loss and actual account movements for cash flow. MultiBiz is a business-finance tracker, not statutory accounting or tax software.

- Income and expense are recognized when a sales invoice or purchase bill is posted, or when a direct cash transaction is posted.
- Cash changes only when a payment, direct cash transaction, capital movement, loan movement or transfer posts.
- Payment against an existing invoice/bill does not recognize income/expense again.

## 2. Sales and purchase documents
Posting a sales invoice recognizes eligible revenue and creates a receivable for its unpaid total. It does not increase cash.
Posting a purchase bill recognizes eligible expense/cost and creates a payable for its unpaid total. It does not decrease cash.
Drafts have no financial effect. Voiding a posted document requires a controlled reversal and must be blocked or adjusted if allocations exist.

## 3. Payments and allocations
A received payment increases the selected account and can be allocated to sales invoices. A made payment decreases the selected account and can be allocated to purchase bills.
- Payment amount must be greater than zero.
- Sum of active allocations cannot exceed payment amount.
- Allocations cannot exceed document outstanding.
- Received payments allocate only to sales invoices; made payments only to purchase bills.
- Payment, document, party and account must belong to the same workspace and business in V1.
- Currency must match.
- Unallocated amount is an advance/credit, not new income or expense.
- Use database transactions and row-level locking to prevent concurrent over-allocation.
- Use idempotency keys to prevent duplicate submissions.

Outstanding invoice = posted invoice total − active allocations − valid credits.
Outstanding bill = posted bill total − active allocations − valid credits.
Unallocated payment = payment amount − active allocations.

## 4. Direct transactions
A direct income transaction records income and immediate account inflow. A direct expense records expense and immediate account outflow. Do not also create an invoice/bill for the same event. An unpaid expense should be represented by a purchase bill.

## 5. Capital, loans and transfers
- Owner contribution: increases cash and capital; not revenue.
- Owner withdrawal: decreases cash and equity; not operating expense.
- Loan proceeds: increase cash and loan liability; not revenue.
- Principal repayment: decreases cash and loan liability; not expense.
- Interest: expense when recognized/paid according to the selected policy.
- Internal transfer: decreases source account and increases destination account atomically; no P&L effect.
- Same-currency inter-business transfers net to zero in consolidated cash. Never count them as income/expense.

## 6. Reporting definitions
- Profit/loss = recognized income − recognized expenses.
- Cash movement = actual inflows − actual outflows.
- Receivables = outstanding sales invoices.
- Payables = outstanding purchase bills.
- Cash balance = opening balance + posted account movements.
- Capital and loans must be displayed separately from operating performance.
- Do not aggregate unlike currencies. V1 reports per business currency; consolidated totals are only valid when currencies match.

## 7. Corrections
Never silently edit or delete posted financial effects. Use reversal/void records with reason, timestamp and actor. Preserve original event and audit history.
