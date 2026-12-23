# MultiBiz

MultiBiz is a multi-tenant SaaS application for managing the finances of multiple businesses through one owner login.

## Product baseline
- SaaS product with strict workspace/tenant isolation.
- One owner login and one workspace in V1.
- Multiple businesses per workspace.
- Simplified accrual-based profit/loss with cash-flow tracking.
- Pakistan-first; PKR default.
- React + Vite + TypeScript; Node.js + Express + TypeScript; PostgreSQL + Prisma.
- Modular monolith. AI assistant is deferred until the financial core is reliable.

## Development setup

### Requirements
- Node.js 22 LTS or later
- npm 10 or later
- Docker Desktop / Docker Engine with Compose

### 1. Configure environment
```bash
cp .env.example .env
```

### 2. Start PostgreSQL
```bash
docker compose up -d postgres
```

### 3. Install dependencies
```bash
npm install
```

### 4. Generate Prisma client
```bash
npm run db:generate
```

### 5. Start frontend and API
```bash
npm run dev
```

- Web: http://localhost:5173
- API health: http://localhost:4000/api/v1/health

## Workspace structure
- `apps/web`: React + Vite + TypeScript frontend
- `apps/api`: Express + TypeScript API and Prisma
- `docs/`: product and engineering documentation

## Current milestone
Phase 1 foundation only. Authentication, tenant-aware database models and financial workflows are not implemented yet. Do not use this scaffold with real financial data.

## Engineering rules
- Never use JavaScript floating-point arithmetic for money.
- Derive tenant scope from the authenticated server-side identity.
- Use database transactions for multi-record financial postings.
- Do not silently delete posted financial events.
- Do not claim tests or checks passed unless they were actually run.
