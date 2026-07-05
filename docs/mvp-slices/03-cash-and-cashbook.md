# MVP Slice 03: Cash And Cashbook

## Goal

Make cash a first-class financial balance for each local church.

The platform records cash registers, cash expenses, cash reimbursements, cash donations, cash deposits, cash withdrawals, cash counts, and export/audit evidence.

## Included

- One or more cash registers per local church.
- Cash register responsible users.
- Cashbook entries.
- Cash expenses.
- Cash reimbursements.
- Cash deposits and withdrawals.
- Cash donations with purpose assignment.
- Cash count records.
- Bank deposit reconciliation.
- Export and audit behavior.

## Not Included

- Physical cash handling.
- Automatic cash count hardware integration.
- Donation receipt generation beyond marking eligible cash donations for later receipt flow.
- Full accounting ledger.

## Roles

- Treasurer manages cash registers, cashbook entries, bank deposits, withdrawals, and exports.
- Donation manager reviews cash donations and donor data where provided.
- Budget owner reviews cash expenses for assigned budgets.
- Local church leadership sees aggregate cash status.
- Association sees aggregate risk/status and detail only with logged reason.
- Auditor reads approved cashbook evidence.
- Admin configures cash registers and permissions.

## Data Objects

- `CashRegister`
- `Purpose`
- `Budget`
- `Expense`
- `Donation`
- `BankTransaction`
- `Receipt`
- `AuditEvent`
- `ExportRun`

## Main Workflow

1. Admin or treasurer creates a cash register for a local church.
2. Treasurer assigns responsible users.
3. Cash movement is recorded as expense, reimbursement, donation, deposit, withdrawal, or correction.
4. Cash donations are assigned to a purpose.
5. Cash expenses follow budget and approval rules where required.
6. Treasurer records cash count.
7. Treasurer records bank deposit when cash is paid into a bank account.
8. Bank CSV import later matches the deposit transaction.
9. Cashbook data is exported for accounting/audit handoff.

## Rules / Permissions

- Cash is a real balance, not only a note.
- Each cash register belongs to one organization unit.
- Cash donations require purpose assignment.
- Cash expenses require receipt/evidence where applicable.
- Cash movements must not be silently deleted.
- Cash corrections create correction records.
- Cash count variance must be visible and explainable.
- Cash deposits can be matched to bank transactions.
- Donor data on cash donations is restricted to donation managers and explicitly allowed users.

## Exports / Audit

- Cashbook exports include movements, counts, deposits, withdrawals, corrections, and audit references.
- Cash count records keep actor, time, counted amount, expected amount, variance, and comment.
- Cash movement corrections keep old and new state.
- Association detail access to cash records is audit logged.

## Acceptance Criteria

- A local church can create multiple cash registers.
- Treasurer can record cash movements.
- Cash donations must have a purpose.
- Cash count can be recorded and compared with expected balance.
- Cash deposit can later be matched with a bank transaction.
- Cashbook can be exported.
- Cash corrections are audit logged.
- Cash data follows local church isolation rules.

## Open Questions

- Required cash count cadence?
- Allowed cash variance policy?
- Cash expense approval thresholds?
- Required evidence for small cash expenses?
- Bank deposit reference convention?
