# Margin Financial Position Review journey

## Decision

The customer journey should have two entry paths that converge at one records handoff:

- **Free position-check path:** landing page → `/audit-start` → `/seller-audit` → records received → position-check findings and recommendation.
- **Paid Financial Position Review path:** Paystack → `/review-started` → optional `/access-scope` review → `/seller-audit` → records received → read-only investigation → Financial Position Brief → final payment and delivery closeout.

The customer should never be sent from the paid redirect back through the pre-payment explainer. The paid redirect now goes directly to `/seller-audit`, with `/access-scope` available as the supporting explanation.

## What the customer sees today

| Stage | Route or channel | What it does | State after the step |
|---|---|---|---|
| 1. Understand the offer | `/` and `/pricing` | Explains the position-first model and sends the customer to the initial position check. | Customer understands that the first step is records-based and read-only. |
| 2. Start the free check | `/audit-start` | Explains what records can establish and why a perfect package is not required. | Customer is ready to submit records, but has not created a handoff yet. |
| 3. Create the records handoff | `/seller-audit` | Captures email, business name and a broad report category. The API creates an intake and handoff token. | Margin has a lead record and the customer can open the Dropbox request. |
| 4. Send files | Dropbox request opened from `/seller-audit` | Customer uploads the available records, returns to Margin and marks the upload step complete. | Customer confirmation is recorded. This is not proof that Margin has verified receipt. |
| 5. Receipt verification | Internal Margin operation plus email | Margin checks the Dropbox request, matches the submission to the intake and confirms the usable records and period. | Records are accepted, more records are requested, or the handoff is held. |
| 6. Investigation | Internal Margin delivery work | Margin works within the agreed account, marketplace, entity, period and financial question. | Evidence position, unresolved items, ownership and next action are prepared. |
| 7. Deliverable | Email or secure document delivery | Margin delivers the Financial Position Brief and explains any evidence qualification. | Customer has the position and can decide what work follows. |
| 8. Final payment | Paystack or agreed invoice process | The remaining 50% is requested at completed-position delivery for the paid review. | Engagement is commercially closed after payment is received or an agreed payment exception is recorded. |

## Route connections

### Landing page and pricing page

The hero and repeated landing-page calls to action point to `/audit-start`. The pricing page's **Start with a Position Check** action also points to `/audit-start`. This is correct for the free, records-first entry point.

The landing page also links to `/access-scope` in supporting sections. That page is explanatory and should not be the primary first step for an unqualified visitor.

### Free position-check path

`/audit-start` explains the examination and ends at `/seller-audit`. `/seller-audit` collects the minimum intake details, creates the handoff record, opens the Dropbox request and records the customer's upload confirmation.

This path is currently a service-assisted path. The site does not automatically generate or display a position-check result after Dropbox upload. Margin must verify the files and send the result or next-step email.

### Paid review path

The external Paystack payment page collects the customer and scope references. After payment, Paystack redirects to `/review-started`.

`/review-started` confirms payment, restates the one-account / one-marketplace / one-entity / one-period / one-question boundary and sends the customer to `/seller-audit`. The customer may open `/access-scope` first if they need to review permissions and records.

`/access-scope` explains the exact records and access boundary. Its **Continue to send records** action goes to `/seller-audit` so the customer reaches the real upload handoff rather than looping back to `/audit-start`.

## The operational states Margin must track

The website currently records intake, upload-opened and upload-confirmed states. The team should add the following states to the operating record, whether in the existing intake system or a simple internal tracker:

1. **Payment received** — Paystack reference, customer, business, scope reference and amount recorded.
2. **Scope confirmed** — one account, marketplace, entity, period and material financial question confirmed.
3. **Records requested** — exact first request sent with a secure upload destination.
4. **Records received** — Dropbox submission matched to the customer and scope.
5. **Records checked** — usable period, source classes, missing evidence and contradictions recorded.
6. **Review in progress** — read-only investigation underway.
7. **Position ready** — Financial Position Brief completed and quality-checked.
8. **Final payment requested** — remaining balance sent with the delivery notice.
9. **Delivered** — brief and supporting evidence delivered through the agreed channel.
10. **Closed or extended** — customer accepts the position, requests a separately scoped extension, or closes with no further action.

A customer marking “I’ve uploaded my files” must never be treated as `Records received` or `Records checked`. It is only a customer-side submission signal.

## What the customer should receive after each paid-review step

### Immediately after Paystack

The redirect page should say that the initial payment was received, show the agreed boundary, explain that records are next, and provide the direct handoff button. It should not imply that the investigation has started before the records are received and checked.

### After the intake form

Margin should email a short confirmation containing:

- the business name and email captured;
- the scope reference;
- the agreed account, marketplace, entity and period;
- the material financial question;
- the upload link;
- the rule that passwords, MFA codes, bank credentials and unrestricted administrator access are not required.

### After verified receipt

Margin should email a receipt confirmation. It should state whether the records are sufficient to begin, what is missing if they are not, and the expected review delivery date or the dependency preventing a date.

### At delivery

The delivery email should include the Financial Position Brief or a secure document link. It should state:

- what was examined;
- what the evidence establishes;
- what is already credited, settled, paid, reversed or unresolved;
- evidence gaps and qualifications;
- the recommended next action;
- the accountable owner and approval boundary;
- the final payment request for the remaining 50%, where applicable.

The brief should not be described as proof of recovered cash unless the records establish cash receipt and reconciliation.

## Gaps that remain outside the website

The site cannot verify a Paystack payment by itself because the Paystack shop page is external to this repository. `/review-started` is therefore a customer-facing redirect and handoff page, not payment verification. The team must match the Paystack reference and scope details before work starts.

The site also does not currently provide a customer-facing secure document-delivery or final-payment state. For the first engagements, email plus a secure document link is sufficient if the internal tracker records delivery and payment status. A dedicated delivery page should be added only when customers need a persistent place to retrieve the brief or when payment verification becomes automated.

The Dropbox request is external. The customer can mark the upload complete before Margin verifies receipt. The internal state must remain qualified until the team checks the files.

The handoff page now asks for the agreed review period instead of presenting a default three-month period. This keeps it consistent with the paid scope boundary and the `/access-scope` page.

## Recommended first-client operating sequence

1. Confirm the scope reference and payment reference manually after Paystack.
2. Send the customer to `/review-started`.
3. Customer opens `/seller-audit` directly or reviews `/access-scope` first.
4. Customer submits records through the Dropbox request.
5. Margin verifies receipt and sends a receipt-and-sufficiency email.
6. Margin performs the read-only review.
7. Margin quality-checks the Financial Position Brief.
8. Margin sends the brief and the remaining-payment request together.
9. After payment, Margin confirms closeout and separately scopes any extension or follow-through.

This is the smallest working experience that preserves the Margin promise: the customer pays for a defined responsibility, sends only the records required, receives a defensible position, and keeps approval authority for consequential work.

## Status tracking additions

The lifecycle needs three dimensions to stay separate:

- **Commercial:** payment pending, payment received, payment exception, final payment requested, final payment received.
- **Scope and delivery:** scope pending, scope confirmed, records requested, records received, records checked, more records requested, on hold, review in progress, position ready, delivered, closed, extended or cancelled.
- **Customer-side upload signals:** intake submitted, upload opened and upload confirmed.

The customer-side upload signals are evidence about what the customer did. They are not proof that Margin received or checked the files. `upload_confirmed` must remain distinct from `records_received` and `records_checked`.

The following states were missing from the original operating list and are now explicitly represented in the shared status contract:

- `payment_pending` and `payment_exception`, so a payment mismatch does not silently look like a ready engagement;
- `scope_pending`, so incomplete account, marketplace, entity, period or question details block review start;
- `intake_submitted`, so the handoff form is distinguishable from a file upload;
- `more_records_requested`, so evidence dependency is visible instead of appearing as a stalled review;
- `on_hold`, so a named blocker, owner and follow-up date can be recorded;
- `final_payment_received`, so delivery and commercial closeout are not conflated;
- `cancelled`, so abandoned or declined work is not left as an unexplained open record.

The frontend now contains a shared status contract at `src/lib/financialPositionReviewJourney.ts`. It provides the canonical status labels, explanations and next internal action. It safely maps the three currently persisted intake states plus `files_received_verified` to the broader operating model.

The authorized sales-leads view now shows the available intake state and the next action for each seller-audit lead. Leads without an intake status are marked **Not yet tracked** rather than being falsely shown as submitted. This gives the operator a visible exception list while the backend remains limited to its currently supported intake-status transitions.

The backend still needs a future status endpoint or schema extension for the full lifecycle. Until that exists, operators should keep the commercial, scope, delivery and closeout fields in the internal tracker and only use the website's persisted intake states for the customer handoff.
