# MVP Slice 02: Bank CSV Reconciliation

## Goal

Add bank transaction import and reconciliation without choosing or integrating a live bank-sync provider.

The platform imports bank CSV files, classifies transactions, matches outgoing payments to exported expenses, and creates clarification cases for unclear records.

## Included

- CSV import for bank transactions.
- Bank account capabilities.
- Incoming and outgoing transaction classification.
- Matching outgoing transactions to expenses and payout exports.
- Manual match correction.
- Clarification list for unclear transactions.
- Restricted visibility for transactions that may contain donor data.
- Exportable reconciliation state.
- Audit log for imports, matches, corrections, and detail access.

## Not Included

- Live bank sync.
- Direct payment initiation.
- Automatic submission of SEPA files.
- Donation matching beyond recording incoming transaction classification hooks.
- Full accounting ledger.

## Roles

- Treasurer imports CSV files, classifies transactions, matches payouts, and resolves unclear transactions.
- Donation manager can review incoming transactions when donation data is involved.
- Local church leadership sees aggregate status only.
- Association sees aggregate status and detail only with logged reason.
- Auditor reads approved import, match, and export evidence.
- Admin configures bank accounts and import settings.

## Data Objects

- `BankAccount`
- `BankTransaction`
- `Expense`
- `ExportRun`
- `AuditEvent`

## Main Workflow

1. Treasurer downloads bank CSV outside the platform.
2. Treasurer imports CSV into the platform.
3. System maps rows to `BankTransaction` records.
4. System separates incoming and outgoing transactions.
5. System classifies outgoing transactions as potential expense payouts, refunds, transfers, or unclear.
6. System matches outgoing transactions to exported expenses where amount, date, reference, and account fit.
7. System marks matched expenses as paid.
8. Unclear transactions go to a clarification list.
9. Treasurer manually resolves unclear transactions.
10. Corrections are audit logged.

## Rules / Permissions

- Bank accounts are configured, not hardcoded.
- One local church can have one or many accounts.
- Account capabilities can include donation intake, expense payout, reserve holding, cash deposit intake, reimbursement payout, project funds, and internal transfers.
- Incoming transactions may contain donor data and must not be visible to every finance role.
- Outgoing transactions can be visible to treasurers and relevant budget owners only when needed.
- Re-imports must not duplicate existing transactions.
- Match changes after export or close require correction records.

## Exports / Audit

- Imported CSV file metadata is audit logged.
- Each created or changed bank transaction is traceable to an import.
- Match decisions store actor, time, target object, and reason when manual.
- Reconciliation status can be exported for audit/accounting handoff.
- Association detail access to bank transaction data is logged with reason.

## Acceptance Criteria

- Treasurer can import a CSV for one configured bank account.
- Duplicate import does not create duplicate bank transactions.
- Outgoing transactions can be matched to exported expenses.
- Matched expenses can be marked paid.
- Unclear transactions appear in a clarification list.
- Transactions with potential donor data have restricted visibility.
- Manual match changes are audit logged.
- No live bank provider is required.

## Open Questions

- First bank CSV format?
- CSV dedupe key?
- Incoming transaction visibility policy?
- Live bank-sync provider later?
- Classification categories for first release?
