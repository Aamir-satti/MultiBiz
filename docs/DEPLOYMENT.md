# MultiBiz — Deployment Baseline

## Environments
Maintain separate local, staging and production environments. Keep secrets and data isolated. Production credentials must never be committed.

## Configuration
Use validated environment variables for database URL, authentication secrets, allowed frontend origins, app environment, logging and any external service credentials. Commit only a sanitized .env.example.

## Containers and database
Use PostgreSQL with persistent storage and restricted network access. Run migrations as a controlled release step. Do not run destructive schema resets in production.

## Security
Enforce HTTPS, secure cookies or an appropriately protected token strategy, rate limits on authentication, strict CORS, input validation, least-privilege database credentials and redacted logs. Back up the database and test restoration.

## Release checklist
- CI tests pass.
- Tenant isolation and financial reconciliation tests pass.
- Staging migration and smoke tests pass.
- Production backup exists and restore procedure is documented.
- Environment variables and secrets verified.
- Monitoring and error reporting enabled.
- Rollback/forward-fix plan documented.
