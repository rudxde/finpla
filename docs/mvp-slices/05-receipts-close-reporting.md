# MVP Slice 05: Receipts, Close, Reporting

## Goal

Add donation receipts, in-kind donation review, export immutability, monthly close, and reporting for local churches and the association.

This slice turns prior operational records into controlled reporting, receipt, and audit packages.

## Included

- Donation receipt preparation and generation.
- Receipt correction status.
- In-kind donations.
- Export packages for expenses, receipts, donations, bank transactions, cashbook, corrections, transfers, approvals, and audit logs.
- Monthly close checklist.
- Post-close correction model.
- Aggregate reports for local church leadership.
- Aggregate association visibility.
- Audit-ready read access.

## Not Included

- Year-end close.
- Full tax/legal automation.
- Automatic in-kind valuation.
- Full double-entry accounting.
- DATEV export unless selected later.
- Procedure documentation generator, except preparation data.

## Roles

- Donation manager creates donation receipts and reviews in-kind donations.
- Treasurer creates exports and supports monthly close.
- Local church leadership reviews aggregate reports and close status.
- Association sees aggregate status, risks, evidence status, close status, association funds, and shared budgets.
- Auditor reads approved audit and close areas.
- Admin configures templates, permissions, and system settings.

## Data Objects

- `Donation`
- `Receipt`
- `CashRegister`
- `BankTransaction`
- `Expense`
- `Approval`
- `AuditEvent`
- `ExportRun`
- `PeriodClose`

## Main Workflow

1. Donation manager selects confirmed donations eligible for receipts.
2. System prepares receipt data.
3. Donation manager reviews donor, address, amount, payment date, purpose, issuing unit, legal recipient, and receipt status.
4. System creates receipt number and PDF.
5. Donation manager records send status.
6. Corrections create correction status and replacement trail.
7. Treasurer creates exports for the period.
8. Local church runs monthly close checklist.
9. System blocks silent changes after close.
10. Corrections are carried into the next open period/export.
11. Association sees aggregate close and risk status.

## Donation Receipts

Receipts can be created by authorized donation managers.

Receipts can be issued on:

- Local church level.
- Association level.

The platform stores:

- Donor.
- Address.
- Amount.
- Payment date.
- Purpose.
- Receipt status.
- Issuing unit.
- Legal donation recipient.
- Receipt number.
- PDF.
- Send status.
- Correction status.

Receipts are only allowed for confirmed donations.

## In-Kind Donations

In-kind donations require:

- Donor data.
- Description.
- Estimated value.
- Valuation basis.
- Purpose.
- Recipient.
- Review by donation manager.
- Receipt eligibility.
- Evidence.
- Status.
- Audit log.

In-kind donations should not be receipted automatically.

## Monthly Close

Each local church should be able to close a month.

The close checklist checks:

- All bank transactions classified.
- All donations reviewed or explicitly left open.
- All cash movements recorded.
- Cash count exists.
- Receipts/evidence exists.
- Expenses approved.
- SEPA payments reconciled.
- Exports created.
- Clarification cases documented.

After close:

- No silent changes.
- Corrections only in the next open period.

## Reports

Local church leadership sees:

- Aggregate donation sums.
- Donation sums by purpose.
- Budget status.
- Open approvals.
- Open expenses.
- Cash status.
- Month close status.
- Open clarification cases.

Association sees:

- Account balances by local church.
- Donation sums by local church.
- Budget status.
- Missing evidence.
- Rule violations.
- Open clarification cases.
- Month close status.
- Association funds.
- Shared budgets.

## Rules / Permissions

- Donation receipts require confirmed donations.
- In-kind donations require manual review.
- Exported data cannot be silently changed.
- Closed periods cannot be silently changed.
- Corrections after export or close must be explicit records.
- Association detail access requires reason and audit log.
- Auditors only see approved audit areas.

## Exports / Audit

Version 1 exports:

- Expenses.
- Receipts.
- Donations.
- Bank transactions.
- Cashbook.
- In-kind donations.
- Corrections.
- Transfers.
- Approvals.
- Audit logs.

Supported formats:

- CSV.
- SEPA XML for payout files.

Later optional format:

- DATEV-compatible export.

## Acceptance Criteria

- Donation manager can create a receipt for a confirmed donation.
- In-kind donation can be recorded and manually reviewed.
- Treasurer can create export packages for selected periods.
- Exported or closed records cannot be silently changed.
- Local church can run a monthly close checklist.
- Association can see aggregate close status across local churches.
- Auditor access is restricted to approved areas.
- Receipt corrections are traceable.

## Open Questions

- Monthly close mandatory?
- First accounting export target?
- Receipt correction process?
- In-kind valuation policy?
- Required reports for local church leadership?
- Required reports for association?
- Auditor scope per level?
