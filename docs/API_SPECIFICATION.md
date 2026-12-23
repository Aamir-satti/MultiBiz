# MultiBiz — API Specification (V1 baseline)

## 1. Conventions
Base path: /api/v1. JSON request/response. HTTPS outside local development. Authenticate private routes. Derive workspace_id from authenticated identity. Never accept workspace_id as authority from request body. Use consistent error envelopes and validation.

Example error:
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Amount must be greater than zero", "fields": { "amount": "Invalid amount" } } }
```

## 2. Endpoint groups

### Authentication
- POST /auth/register
- POST /auth/login
- POST /auth/logout
- GET /auth/me

### Workspace and businesses
- GET /workspace
- GET /businesses
- POST /businesses
- GET /businesses/:businessId
- PATCH /businesses/:businessId
- POST /businesses/:businessId/archive

### Master data
- GET/POST /businesses/:businessId/parties
- GET/PATCH /parties/:partyId
- GET/POST /businesses/:businessId/accounts
- GET/PATCH /accounts/:accountId
- GET/POST /businesses/:businessId/categories

### Financial records
- GET/POST /businesses/:businessId/transactions
- GET/POST /businesses/:businessId/documents
- GET /documents/:documentId
- PATCH /documents/:documentId (draft only)
- POST /documents/:documentId/post
- POST /documents/:documentId/void
- GET/POST /businesses/:businessId/payments
- POST /payments/:paymentId/allocations
- POST /payments/:paymentId/reverse
- GET/POST /businesses/:businessId/transfers
- GET/POST /businesses/:businessId/capital-movements
- GET/POST /businesses/:businessId/loans

### Dashboards and reports
- GET /dashboard?businessId=&from=&to=
- GET /reports/profit-loss
- GET /reports/cash-flow
- GET /reports/receivables
- GET /reports/payables
- GET /reports/transactions/export

## 3. API requirements
- Validate types, lengths, enums, dates and positive decimal amounts.
- Apply tenant/business authorization to every endpoint and nested resource.
- Paginate list endpoints; cap page size.
- Use explicit sorting allowlists.
- Use idempotency keys for payment, transfer and direct transaction creation.
- Return calculated totals from backend services.
- Reject modifications to posted financial records except through documented reversal/void operations.
- Return 404 for inaccessible resources where appropriate to avoid leaking their existence.
- Add request IDs and structured server logs.
- Define exact DTO schemas and OpenAPI documentation during implementation; this file is the route-level baseline, not a substitute for generated API schemas.
