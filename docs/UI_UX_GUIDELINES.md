# MultiBiz — UI/UX Guidelines

## 1. Principles
Prioritize financial clarity, predictable navigation, accessibility and responsive behavior. Keep workspace-wide and business-specific data visibly distinct. Never use color as the only status indicator.

## 2. Main navigation
Dashboard; Businesses; Transactions; Invoices & Bills; Payments; Accounts; Customers & Suppliers; Capital & Loans; Transfers; Reports; Settings. AI assistant is deferred.

## 3. Header
Show page title/breadcrumb, business scope selector (All Businesses or one business), relevant date filter, notifications and profile menu. The selector is not a security boundary; the API independently enforces scope.

## 4. Dashboards
Consolidated dashboard: recognized income, recognized expenses, profit/loss, cash/bank balances, receivables, payables and active business count. Include trends, due items and recent transactions.
Business dashboard: same metrics scoped to one business, with currency clearly shown.
Every metric must state its period and business scope. Do not conflate cash, profit, capital, receivables and payables.

## 5. Lists and forms
Lists need server-side pagination, filters, sorting, empty/error/loading states and currency-aware amounts.
Forms need visible labels, required markers, client and server validation, field-level errors, preserved values after recoverable failures and duplicate-submit protection.
Payment forms must show document outstanding, amount allocated and remaining unallocated amount. Invoice/bill totals calculated on the server are authoritative.

## 6. Status
Use explicit labels: Draft, Unpaid, Partially paid, Paid, Overdue, Cancelled and Reversed. Overdue is derived from due date and outstanding balance.

## 7. Reports
Show title, date range, business scope, currency, generation time, filters and definitions. Export must match active filters and authorization scope.

## 8. Responsive/accessibility
Desktop: persistent sidebar and useful tables. Tablet: collapsible navigation. Mobile: compact navigation, single-column forms and readable transaction cards. Use semantic HTML, keyboard support, visible focus, associated labels and accessible chart summaries.

## 9. Data states
Distinguish a real zero from unavailable data. Never replace failed API responses with zero-valued financial figures.
