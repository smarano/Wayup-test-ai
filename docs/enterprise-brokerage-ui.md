# Swiss Brokerage Suite — Modular Enterprise UI (Design Spec)

This workspace adds a **role-based**, **enterprise-grade** UI shell for a Swiss financial/insurance brokerage. It is built on Fuse (Angular Material + Tailwind) and follows a consistent **sidebar + topbar + content** layout with heavy use of **tables, filters, badges, and traceability links**.

## Roles & dashboards

### Admin / Internal Operator
- **Primary dashboard**: `Admin dashboard`
  - Total contracts value (CHF)
  - Total commissions expected (CHF)
  - Commissions received vs pending (progress indicator)
  - Commissions paid to mediators
  - Invoice status (Issued / Paid / Overdue)
  - Alerts: unpaid invoices, pending reconciliations, upcoming expected commissions

### Mediator (Agent)
- **Mediator dashboard**
  - Monthly commissions summary (earned / paid / pending)
  - Paid vs pending progress indicator
  - Assigned contracts
  - Quick action: upload signed contracts

### End Customer
- **Customer dashboard**
  - Signed contracts list
  - Download documents

## Global layout (UX principles)
- **Left sidebar navigation**: role-specific modules; concise groups; badges for alert counts.
- **Top bar**: profile, notifications, search (provided by Fuse layout).
- **Main content**:
  - Header with title, short subtitle, and primary action button(s)
  - Filter row (search + selects + apply/reset)
  - Table list → detail views (tabs for linked entities)
- **Visual system**
  - Status badges: green (active/confirmed/paid), amber (pending/expected/earned), red (overdue/unmatched/disabled), gray (draft)
  - Progress bars where a “part of whole” is critical (received vs pending, paid vs pending)
  - Traceability panels show relationship paths (Payout → Commissions → Contracts → Client/Mediator/Agency → Documents)

## Modules & screens (routes)

### CRM
- **Clients**
  - List: `brokerage/crm/clients`
  - Detail: `brokerage/crm/clients/:id` (tabs: profile, contracts, mediators, documents)
- **Mediators**
  - List: `brokerage/crm/mediators`
  - Detail: `brokerage/crm/mediators/:id`
    - Commission overrides per category
    - Contracts handled
    - Commission history (earned/received/paid)
    - Portal access enable/disable

### Products, Categories & Agencies
- **Product categories**
  - List: `brokerage/catalog/categories`
  - Detail/config: `brokerage/catalog/categories/:id`
- **Agencies**
  - List: `brokerage/catalog/agencies`
  - Detail: `brokerage/catalog/agencies/:id`
    - Provided categories
    - Company commission % per category

### Contracts
- List: `brokerage/contracts`
- Create: `brokerage/contracts/new`
- Edit: `brokerage/contracts/:id`
- Contract status: Draft / Pending / Confirmed / Closed
- Always display calculated:
  - Company commission
  - Mediator commission

### Commissions & Mediator payments
- Overview: `brokerage/commissions`
  - Filters: month, mediator, status
  - Commission status: Expected / Earned / Received / Paid
- Payout preparation: `brokerage/commissions/payouts`
  - Multi-select commissions
  - Generate statement
  - Traceability panel
  - Allow payout even if agency not yet paid (status remains visible)

### Agency statements & reconciliation
- Statements list/upload: `brokerage/reconciliation/statements`
- Statement detail: `brokerage/reconciliation/statements/:id`
  - Extracted data preview (contract number, commission amount)
  - Matching status: matched / partially matched / unmatched
  - AI-assisted recognition (visual hint only)

### Document management
- List: `brokerage/documents`
- Upload: `brokerage/documents/upload`
  - Scan from mobile (QR hint) / Upload PDF
  - Link to clients / contracts / mediators
  - Types: signed contracts, agency reports, administrative docs

### Invoicing
- Incoming invoices: `brokerage/invoicing/incoming`
  - Upload (scan/PDF)
  - OCR preview
  - Suggested account with manual override
- Outgoing invoices: `brokerage/invoicing/outgoing`
  - Free-text service description (no service catalog)
  - Status: Issued / Paid / Overdue
  - Payment reminders
  - Bank matching via reference code (visual only)

### Accounting (simplified)
- Chart of accounts: `brokerage/accounting/accounts`
- Account detail: `brokerage/accounting/accounts/:id`
  - Linked invoices
  - Movements list

### Payroll (employees only)
- Employees: `brokerage/payroll/employees`
- Payroll generation: `brokerage/payroll/generate` (Excel template + placeholder mapping)
- Generated files: `brokerage/payroll/files`

## Role-based navigation & landing
- Root path `/brokerage` redirects to:
  - `/brokerage/admin/dashboard` for `role=admin`
  - `/brokerage/mediator/dashboard` for `role=mediator`
  - `/brokerage/customer/dashboard` for `role=customer`

To switch role in the demo environment, change `role` in `src/app/mock-api/common/user/data.ts`.

