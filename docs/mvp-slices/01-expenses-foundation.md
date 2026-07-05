# MVP Slice 01: Expenses Foundation

## Goal

Deliver the first usable workflow: a local church member submits an expense with a receipt, the expense is checked against budget and purpose rules, approvers decide, and the treasurer exports payout files.

This slice starts with the full association plus local church tenant model, but avoids live bank sync.

## Included

- Association and local church setup needed for expense workflows.
- Local church roles and permissions for members, budget owners, treasurers, leadership, association users, auditors, and admins.
- Bank account configuration without live sync.
- Purpose catalog for local churches.
- Budget setup with allowed purposes and preferred purpose order.
- Approval rules with local templates and overrides.
- Expense submission with receipt upload.
- OCR-ready receipt metadata storage.
- Automatic purpose allocation for expenses.
- Manual purpose allocation correction before export.
- Approval workflow.
- SEPA XML export for payouts.
- CSV export for payout/accounting handoff.
- Audit log for critical actions.

## Not Included

- Live bank sync.
- Automatic bank payment submission.
- Donation workflows.
- Cashbook workflows.
- Donation receipts.
- Month close enforcement.
- Full double-entry accounting.
- DATEV export.

## Roles

- Member submits expenses, uploads receipts, and sees own expense status.
- Budget owner reviews assigned budget expenses, approves or rejects, and can adjust purpose allocation according to rules.
- Treasurer prepares payouts, creates SEPA XML and CSV exports, and can correct purpose allocations.
- Local church leadership sees aggregate expense and budget status.
- Association sees aggregate risk/status and detail only with logged reason.
- Auditor reads approved audit areas.
- Admin configures organization units, roles, accounts, templates, purposes, budgets, and rules.

## Data Objects

- `OrganizationUnit`
- `BankAccount`
- `Purpose`
- `Budget`
- `Expense`
- `ExpensePurposeAllocation`
- `ApprovalRule`
- `Approval`
- `Receipt`
- `AuditEvent`
- `ExportRun`

## Main Workflow

1. Member buys something.
2. Member submits an expense.
3. Member uploads a receipt.
4. System stores original file, file hash, uploader, upload time, and OCR-ready extracted data.
5. Member selects a budget.
6. System checks budget rules.
7. System determines purpose allocation using allowed purposes and preferred purpose order.
8. Approval rule is applied.
9. Budget owners approve or reject.
10. Treasurer optionally checks payout readiness.
11. System creates payout proposal.
12. Treasurer exports SEPA XML or CSV.
13. Treasurer executes payment in banking outside the platform.
14. Expense becomes exportable and later reconcilable by CSV bank import in slice 02.

## Rules / Permissions

- A budget is an expense permission, not a money source.
- A purpose is the source and restriction of money.
- Budgets define which purposes can fund expenses.
- Budgets can define a preferred purpose order.
- The system can split one expense across multiple purposes if the preferred purpose does not cover the full amount.
- Budget owners and treasurers can change purpose allocation before export.
- Allocation changes create a correction-style record with user, time, and reason.
- After export, allocation cannot be silently overwritten.
- Rule templates from the association can be used by local churches.
- Local churches can override templates where allowed.
- Templates and overrides are versioned.
- Historic expenses keep the rule, budget, and purpose versions active at the time.

## Exports / Audit

- SEPA XML contains payout data only. The platform does not send it to a bank.
- CSV export supports accounting handoff and review.
- Exported expenses become locked against silent mutation.
- Later corrections are exported as correction movements.
- Audit log covers receipt upload, expense submission, approval decisions, purpose allocation changes, export creation, and association detail access.

## Acceptance Criteria

- A member can submit an expense with a receipt.
- The original receipt and its hash are stored.
- A budget owner can approve or reject the expense.
- Purpose allocation is calculated from budget rules.
- Purpose allocation can be corrected with reason before export.
- Treasurer can create SEPA XML and CSV payout exports.
- Exported expenses cannot be silently changed.
- Association users cannot see local church details without a logged reason.
- Leadership can see aggregate budget and expense status without donor-level or unrelated sensitive data.

## Open Questions

- OCR provider?
- First SEPA XML profile details?
- Negative purpose balance policy?
- Approval thresholds?
- Required treasurer check before payout?
