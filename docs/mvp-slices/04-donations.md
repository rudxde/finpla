# MVP Slice 04: Donations

## Goal

Support donation intake and matching while protecting donor data.

The platform creates donation intents from a public landing page, matches incoming transfers or PayPal returns, handles donations without a form, and routes unclear cases to donation managers.

## Included

- Public donation landing page.
- Public purposes visible on the landing page.
- Donation intent creation.
- Unique donation reference generation.
- Transfer instructions.
- PayPal redirect concept.
- Incoming payment matching.
- Donations without form.
- Matching confidence model.
- Clarification queue.
- Donor privacy rules.
- Purpose catalog and association templates.
- Local purpose overrides.

## Not Included

- Automatic donation receipt creation.
- In-kind donations.
- Recurring donation profiles.
- Direct payment initiation.
- Full PayPal settlement/accounting automation unless later refined.

## Roles

- Donation manager sees individual donations, donor data, incoming payment details, and clarification cases.
- Treasurer sees payment status and bank transaction data needed for reconciliation, with donor data restricted where possible.
- Local church leadership sees aggregate donation data only.
- Budget owner does not see donor data.
- Association sees aggregate donation data and detail only with logged reason.
- Admin configures purpose templates, public purposes, and permissions.

## Data Objects

- `Purpose`
- `DonationIntent`
- `Donation`
- `BankTransaction`
- `AuditEvent`

## Main Workflow

1. Donor opens the landing page.
2. Donor selects a public purpose.
3. Donor enters amount.
4. Donor optionally enters data for a donation receipt.
5. System creates a unique donation reference.
6. Donor receives transfer details or is redirected to PayPal.
7. Bank CSV import or PayPal result reports payment.
8. System matches payment to donation intent.
9. Exact match creates a confirmed donation.
10. Amount mismatch or unclear data creates a clarification case.

## Donations Without Form

Payments without a donation intent are still processed.

The system attempts purpose detection using:

- Remittance text.
- Account.
- Amount.
- Sender.
- Historical donor patterns.
- Purpose synonyms.
- Campaign references.
- Purpose catalog.
- Payment rhythm.
- Known standing orders.

## Confidence Model

### Exact

Examples:

- Exact campaign reference.
- Exact purpose name.
- Account maps to one purpose.
- Known standing order with identical pattern.

Action: automatic assignment allowed.

### Likely

Examples:

- Similar purpose text.
- Synonym matches.
- Donor has historical pattern.
- Multiple purposes possible but one is likely.

Action: donation manager receives a suggestion.

### Unclear

Examples:

- Empty remittance.
- Only says "donation".
- Conflicting information.
- Multiple plausible purposes.
- Amount differs from donation intent.

Action: clarification queue.

## Rules / Permissions

- Individual donations and donor data are visible only to donation managers and explicitly allowed users.
- Local church leadership sees aggregate totals by period, purpose, budget relation, and association share.
- Budget owners do not see donor data.
- Association users see aggregate donation data by default.
- Detail access to donations requires valid reason and audit log.
- Bank transactions with donor data must not be exposed broadly.
- A real donation exists only after confirmed payment.
- Donation intents can be waiting for payment, paid, expired, amount mismatch, unclear, or cancelled.
- Purpose templates from the association can include standard purposes, synonyms, receipt rules, matching rules, budget suggestions, and standard approval rules.
- Local overrides do not retroactively change historic donations.
- Conflicts between local and central purposes create clarification cases.

## Exports / Audit

- Donation matching decisions are audit logged.
- Manual purpose changes store actor, time, and reason.
- Donor detail access is audit logged.
- Donation data can be exported later for receipts/accounting.
- Historic donations keep purpose version active at payment/match time.

## Acceptance Criteria

- Donor can create a donation intent from the landing page.
- System creates a unique transfer reference.
- Exact incoming payment can create a confirmed donation.
- Mismatched or unclear payment creates a clarification case.
- Donation without form can be classified by confidence.
- Donation manager can resolve clarification cases.
- Leadership sees aggregate donation data only.
- Budget owner cannot see donor data.
- Association detail access is logged.

## Open Questions

- PayPal integration depth?
- Public purpose selection rules?
- Required donor fields?
- Standing order support in MVP?
- Automatic association share forwarding?
- Central levy handling?
