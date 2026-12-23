# MultiBiz — Testing Strategy

## 1. Testing layers
- Unit tests: money calculations, document totals, allocations, outstanding balances and report calculations.
- Integration tests: database constraints, transactions, posting, reversal and tenant scoping.
- API tests: authentication, validation, permissions, pagination and error contracts.
- UI tests: forms, filters, navigation, loading/empty/error states and responsive behavior.
- End-to-end tests: core invoice-to-payment and bill-to-payment journeys.
- Security tests: cross-tenant access, injection, session handling and authorization bypass.
- Migration tests: clean install, upgrade and rollback/restore procedure.

## 2. Financial fixtures
Invoice PKR 100,000; received payments 30,000 + 40,000 + 30,000. Expected revenue 100,000, cash received 100,000, receivable zero; payment does not recognize revenue again.
Bill PKR 80,000; supplier payments 20,000 + 30,000. Expected expense 80,000, cash paid 50,000, payable 30,000.
Capital contribution PKR 500,000 increases account cash and capital, not income.
Transfer PKR 200,000 between same-currency businesses changes each business account but not consolidated cash or P&L.

## 3. Tenant isolation matrix
Create two workspaces. For every resource, attempt cross-tenant GET, PATCH, POST using foreign IDs, archive, export and attachment access. Expect no unauthorized data or mutation. Test forged business IDs and filters.

## 4. Concurrency/idempotency
Test simultaneous allocations against one invoice, duplicate payment and transfer submissions, concurrent reversal/allocation and reuse of idempotency keys. Expect no over-allocation, duplicate cash movement or one-sided transfer.

## 5. Release gates
Do not release if tenant isolation fails, reconciliation fails, duplicate posting is possible, allocations can exceed balances, posted records can be silently deleted, migrations are untested or backups cannot be restored.
Record actual commands and test results; never claim tests passed unless executed.
