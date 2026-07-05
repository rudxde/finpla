# MVP Slice 00: Overview

## Goal

Build a multi-tenant finance platform for free churches, local churches, and their association.

The platform helps local churches and the association operate finance workflows before final accounting:

- Submit and approve expenses.
- Store receipts in a GoBD-near way.
- Manage budgets, purposes, and restricted funds.
- Export SEPA XML and CSV files.
- Import and classify bank transactions.
- Record donations, cash, in-kind donations, and receipts.
- Keep local church and association views separated.

V1 is not the leading accounting system. It is an operational finance system with exports for accounting software, tax advisors, or later DATEV-compatible workflows.

## Included

- Association plus local church organization model.
- Multi-tenant local church data separation.
- Roles and permission boundaries.
- Accounts, purposes, budgets, approvals, expenses, receipts, cash, donations, exports, and audit logs.
- Aggregate association visibility.
- Logged detail access when the association has a valid reason.
- Versioning for rules, purposes, and budgets.
- Corrections instead of silent overwrites after export or close.

## Not Included

- Full double-entry accounting.
- Year-end close.
- Direct bank payment initiation.
- Automatic payment submission to banks.
- Live bank sync in the first expense slice.
- DATEV export in the first MVP slices.

## Organization Model

The association is the legal entity. Local churches are operational subunits.

Bank accounts legally belong to the association but can be operated by one local church. Each local church has its own roles, budgets, purposes, cash registers, accounts, and views.

Local church data is separated by default. Association users see aggregate data unless a valid reason grants detail access.

Valid reasons for association detail access include:

- Audit.
- Escalation.
- Month close.
- Year-end preparation.
- Association-owned funds.
- Shared budgets.
- Rule violations.

Each association detail access is written to the audit log.

## Roles

- Member: submits expenses, uploads receipts, sees own reimbursement status and own cases.
- Budget owner: reviews expenses for assigned budgets, approves or rejects, checks or adjusts purpose allocation, sees budget status.
- Treasurer: prepares payouts, creates SEPA XML, imports bank CSV, matches bank transactions, manages cashbook, creates exports, corrects purpose allocations.
- Donation manager: sees individual donations and donor data, reviews transfer and PayPal donations, reviews cash and in-kind donations, assigns purposes, creates donation receipts, resolves donation clarification cases.
- Local church leadership: sees aggregate donation data, budget summaries, open approvals, open expenses, and aggregate reports. Does not see individual donor data.
- Association: sees aggregate data, open risks, evidence status, month close status, association funds, and shared budgets. Detail access requires reason and audit log.
- Auditor: read-only access to approved audit areas.
- Admin: manages organization units, roles, permissions, accounts, templates, and system settings.

## Cross-Cutting Rules

- No silent overwrites for critical finance data.
- Critical changes create audit events.
- Receipts keep original file, file hash, upload time, uploader, version history, and correction history.
- Rules, purposes, and budgets are versioned.
- Historic records keep the version active at the time.
- Data already exported or period-closed can only change through correction movements.
- Purpose balances must not become negative unless a defined pre-financing policy allows it.
- Donor data is more restricted than normal finance data.
- Bank transaction visibility must account for donor data in remittance and sender fields.
- Exports must be reproducible.
- Approval and matching rules must be testable.
- Clarification cases are explicit records, not hidden states.

## Slice Roadmap

1. Expenses foundation: organization, roles, purposes, budgets, expense submission, receipt upload, approval, SEPA XML, CSV payout export.
2. Bank CSV reconciliation: import transactions, classify, match expense payouts, resolve unclear transactions.
3. Cash and cashbook: cash registers, cash expenses, cash donations, cash count, deposits, exports.
4. Donations: landing page, donation intents, references, PayPal redirect concept, matching, donor privacy, clarification queue.
5. Receipts, close, reporting: donation receipts, in-kind donations, monthly close, reports, export/audit packages.

## Canonical Data Objects

### OrganizationUnit

- `id`
- `name`
- `type`: `association` or `local_church`
- `parent_id`
- `legal_entity_id`
- `visibility_policy`
- `settings`

### BankAccount

- `id`
- `legal_owner_id`
- `operated_by_unit_id`
- `iban`
- `name`
- `account_type`
- `capabilities`
- `sync_provider`
- `status`

### CashRegister

- `id`
- `organization_unit_id`
- `name`
- `responsible_user_ids`
- `status`

### Purpose

- `id`
- `organization_unit_id`
- `name`
- `description`
- `synonyms`
- `is_public`
- `is_donation_receipt_eligible`
- `balance`
- `valid_from`
- `valid_to`
- `version`
- `template_source_id`
- `override_mode`

### Budget

- `id`
- `organization_unit_id`
- `parent_budget_id`
- `name`
- `description`
- `limit_amount`
- `period_start`
- `period_end`
- `responsible_user_ids`
- `approval_rule_id`
- `allowed_purpose_ids`
- `preferred_purpose_order`
- `status`
- `version`

### Expense

- `id`
- `organization_unit_id`
- `submitted_by_user_id`
- `budget_id`
- `amount`
- `currency`
- `vendor`
- `expense_date`
- `description`
- `status`
- `receipt_ids`
- `approval_state`
- `payout_state`
- `export_state`

### ExpensePurposeAllocation

- `id`
- `expense_id`
- `purpose_id`
- `amount`
- `allocation_type`: `automatic`, `manual`, or `correction`
- `created_by_user_id`
- `reason`
- `created_at`

### DonationIntent

- `id`
- `organization_unit_id`
- `purpose_id`
- `amount`
- `payment_method`
- `reference`
- `donor_data`
- `receipt_requested`
- `status`
- `expires_at`

### Donation

- `id`
- `organization_unit_id`
- `purpose_id`
- `amount`
- `payment_date`
- `payment_source`
- `donor_id`
- `receipt_status`
- `match_confidence`
- `source_transaction_id`
- `status`

### BankTransaction

- `id`
- `bank_account_id`
- `amount`
- `booking_date`
- `value_date`
- `counterparty_name`
- `counterparty_iban`
- `remittance_information`
- `direction`: `incoming` or `outgoing`
- `classification`
- `visibility_level`
- `matched_object_type`
- `matched_object_id`
- `status`

### ApprovalRule

- `id`
- `organization_unit_id`
- `template_id`
- `name`
- `rule_definition`
- `version`
- `active_from`
- `active_to`
- `mode`: `template` or `override`

### Approval

- `id`
- `object_type`
- `object_id`
- `approver_user_id`
- `decision`
- `comment`
- `decided_at`

### Receipt

- `id`
- `uploaded_by_user_id`
- `file_id`
- `hash`
- `original_filename`
- `mime_type`
- `uploaded_at`
- `extracted_data`
- `status`

### AuditEvent

- `id`
- `actor_user_id`
- `organization_unit_id`
- `object_type`
- `object_id`
- `action`
- `before`
- `after`
- `reason`
- `created_at`

### ExportRun

- `id`
- `organization_unit_id`
- `export_type`
- `period_start`
- `period_end`
- `format`
- `status`
- `created_by_user_id`
- `created_at`
- `file_id`

### PeriodClose

- `id`
- `organization_unit_id`
- `period_start`
- `period_end`
- `status`
- `checklist`
- `closed_by_user_id`
- `closed_at`

## Acceptance Criteria

- A reader can understand the V1 product boundary without the imported German source.
- Every slice doc references the same organization and permission model.
- Each slice can be refined independently without changing the legal/tenant model.
- V1 non-goals stay explicit and repeated where relevant.
- Open questions are moved to the slice where they affect implementation.

## Open Questions

- First accounting export target?
- Minimum association-mandated hardship rules?
- Exact auditor data scope per level?
