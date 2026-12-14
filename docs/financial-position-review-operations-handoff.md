# Implementation handoff: complete the Financial Position Review operating lifecycle

## Assignment

Complete the backend and operational layer for Margin’s Financial Position Review journey. The frontend already presents the customer path and the admin view now exposes the current intake state and next action. The remaining work is to make the full lifecycle persistable, auditable and operationally usable from payment through closeout.

This is a handoff to an implementation agent. Do not return a design proposal. Inspect the repository, identify the backend/API and persistence layer used by the existing seller-audit intake flow, implement the required lifecycle support, run the tests and build, and leave the repository in a shippable state.

The finished experience must let Margin answer, for every paid review:

- Has the payment been verified?
- Is the review boundary complete?
- Has the records request been sent?
- Did the customer say they uploaded files?
- Did Margin verify that the files were received?
- Are the records sufficient to begin?
- Is more evidence required?
- Is the review in progress?
- Is the Financial Position Brief ready?
- Was the final payment requested and received?
- Was the brief delivered?
- Is the engagement closed, extended, held or cancelled?

The system must never collapse these states into one generic “in progress” value.

## Product context

Margin is an accountable financial investigation firm for established Amazon businesses. A Financial Position Review is a defined, records-first, read-only examination. The customer pays for a bounded responsibility. Margin establishes what the records support, identifies unresolved items and returns a Financial Position Brief. Consequential actions remain subject to customer approval and separate scope.

The paid customer path is:

```text
Paystack payment
→ /review-started
→ /access-scope when the customer wants to inspect the boundary
→ /seller-audit
→ external Dropbox upload
→ receipt verification
→ records sufficiency check
→ read-only investigation
→ Financial Position Brief
→ final payment request
→ final payment received
→ delivery confirmation
→ closeout or separately scoped extension
```

The free position-check path uses the same records handoff but does not begin with a paid-review payment:

```text
/ or /pricing
→ /audit-start
→ /seller-audit
→ external Dropbox upload
→ receipt verification
→ position-check result and recommendation
```

The two paths may share intake mechanics, but the system must retain whether the engagement is a free position check or a paid Financial Position Review.

## Existing frontend and API context

Inspect these files before changing anything:

- `src/pages/ReviewStarted.tsx`
- `src/pages/AccessScope.tsx`
- `src/pages/AmazonAuditIntro.tsx`
- `src/pages/SellerAuditHandoff.tsx`
- `src/pages/SalesLeads.tsx`
- `src/lib/api.ts`
- `src/lib/financialPositionReviewJourney.ts`
- `src/lib/analyticsEvents.ts`
- `src/App.tsx`
- `docs/financial-position-review-journey.md`

The current seller handoff API already supports the following operations:

- Create an intake through `POST /api/sales-leads`.
- Update the intake with `PATCH /api/sales-leads/:leadId/intake-status`.
- Existing intake-status values are `upload_opened`, `upload_confirmed` and `files_received_verified`.
- The frontend stores a handoff token and uses it when updating the intake.
- The external Dropbox request is opened from `/seller-audit`.

The current frontend status contract is in `src/lib/financialPositionReviewJourney.ts`. Treat it as the intended product vocabulary, but verify the backend’s actual schema and conventions before extending it.

## Required lifecycle status model

Implement a persisted lifecycle that supports at least these states. Use the repository’s existing naming convention if the backend requires a different representation, but preserve the meaning and expose a stable API contract.

### Commercial states

- `payment_pending`
- `payment_received`
- `payment_exception`
- `final_payment_requested`
- `final_payment_received`

### Scope and delivery states

- `scope_pending`
- `scope_confirmed`
- `records_requested`
- `records_received`
- `records_checked`
- `more_records_requested`
- `on_hold`
- `review_in_progress`
- `position_ready`
- `delivered`
- `closed`
- `extended`
- `cancelled`

### Customer-side upload signals

Keep these separate from the verified operational states:

- `intake_submitted`
- `upload_opened`
- `upload_confirmed`

`upload_confirmed` means only that the customer returned to the site and said the files were uploaded. It must never automatically mean `records_received` or `records_checked`.

## Data model requirements

Use the existing sales-lead or intake record where appropriate, or create a related review-engagement record if that is safer for compatibility. Do not create duplicate parallel truths without a clear relationship.

The persisted record must support:

- Stable lead or engagement ID.
- Engagement type: free position check or paid Financial Position Review.
- Customer name and email.
- Business name.
- Paystack reference, when applicable.
- Payment amount and currency, when applicable.
- Payment verification timestamp.
- Scope reference.
- Amazon account or account identifier, where available.
- Marketplace.
- Legal entity.
- Review period.
- Material financial question.
- Current lifecycle status.
- Previous status or transition history.
- Status changed timestamp.
- Status changed by: customer, system or named Margin operator.
- Reason or note for the transition.
- Current owner.
- Next action.
- Next-action due date or follow-up date.
- Upload-opened timestamp.
- Customer upload-confirmed timestamp.
- Margin receipt-verified timestamp.
- Records-checked timestamp.
- Review-started timestamp.
- Position-ready timestamp.
- Final-payment-requested timestamp.
- Final-payment-received timestamp.
- Delivered timestamp.
- Closed, extended or cancelled timestamp.
- Evidence gaps or missing-record note.
- Delivery channel and delivery reference.
- Final payment reference, when applicable.

Do not store passwords, MFA codes, bank credentials or unrestricted account credentials.

## State transition rules

Implement server-side validation for valid transitions. Do not let a client directly set any arbitrary state.

The minimum valid progression is:

```text
payment_pending
→ payment_received
→ scope_pending
→ scope_confirmed
→ records_requested
→ intake_submitted
→ upload_opened
→ upload_confirmed
→ records_received
→ records_checked
→ review_in_progress
→ position_ready
→ final_payment_requested
→ final_payment_received
→ delivered
→ closed
```

The following branches must be supported:

```text
records_checked
→ more_records_requested
→ records_received
→ records_checked
```

```text
scope_confirmed
→ on_hold
→ scope_confirmed or records_requested
```

```text
position_ready
→ extended
```

`extended` must represent a separately scoped and approved piece of work. It must not silently expand the original engagement.

`payment_exception` may be entered from a payment-related state when a reference, amount, currency or settlement cannot be matched. The review must not enter `scope_confirmed` or `review_in_progress` until the exception is resolved.

`cancelled` must require a reason and should preserve the prior state, payment treatment and retention decision.

## API requirements

Add or extend APIs for the following operations:

### Payment verification

Provide a protected operation for an authorized operator or payment webhook integration to record verified payment. It must accept or link:

- Paystack reference.
- Customer and business.
- Amount and currency.
- Engagement type.
- Scope reference.
- Verification timestamp.

It must be idempotent. Replaying the same Paystack reference must not create duplicate engagements or duplicate payment events.

If automatic Paystack webhook verification is not available in this repository, implement a protected manual verification endpoint that records who verified the payment and when. Do not claim that a redirect alone proves payment.

### Scope confirmation

Provide a protected operation to confirm the five review boundaries:

- One Amazon account.
- One marketplace.
- One legal entity.
- One review period.
- One material financial question.

The operation must reject an incomplete paid-review scope unless the operator explicitly places it on hold or marks it as payment exception.

### Intake-status updates

Extend the existing intake-status API or create a related review-status API. Preserve the current handoff-token authorization for customer-side events. Use authenticated operator authorization for payment, scope, records, review, delivery and closeout events.

Each transition must append an immutable audit event containing:

- Engagement ID.
- Previous state.
- New state.
- Actor type and actor ID when available.
- Timestamp.
- Reason or note.
- Relevant reference, such as payment ID, delivery ID or upload verification note.

### Internal retrieval

The internal admin view must be able to retrieve:

- Current status.
- Customer and business.
- Engagement type.
- Payment state.
- Scope fields.
- Records state.
- Current owner.
- Next action.
- Due date.
- Last transition.
- Transition history.
- Evidence-gap note.
- Delivery and final-payment state.

The existing `SalesLeads` view can remain the entry point, but the operator must be able to open a detail view or otherwise inspect the full record. A table-only display is insufficient once the lifecycle is persisted.

## Customer experience requirements

The customer should receive a clear acknowledgement after each meaningful external step. Use the existing email or notification infrastructure if available. Do not create a second unrelated messaging system.

### After payment

Tell the customer:

- The initial payment was received or is being verified.
- The review boundary that is currently recorded.
- That records are next.
- That the review has not begun until the records are received and checked.
- That passwords, MFA codes, bank credentials and unrestricted administrator access are not required.

### After intake submission

Send or expose a confirmation containing:

- Business name.
- Engagement type.
- Scope reference.
- Account, marketplace, entity, period and question when known.
- Upload destination.
- Contact email.
- Expected receipt-confirmation behavior.

### After upload confirmation

Do not say that Margin has received the files. Say that the customer’s submission signal was recorded and that Margin will verify receipt.

### After verified receipt

Confirm:

- The files were matched to the engagement.
- The records are sufficient to begin, or list what is missing.
- The expected review date or the dependency preventing a date.
- The current scope boundary.

### When more records are needed

Tell the customer:

- Which record class is missing.
- Why it matters to the financial question.
- Whether the review is paused.
- Who owns the next action.
- The follow-up date.

### At position-ready and delivery

The delivery event must support a Financial Position Brief or secure document link. The delivery record must capture the document reference and channel.

The customer-facing delivery message must distinguish:

- What was examined.
- What the evidence establishes.
- What is already credited, settled, paid, reversed or unresolved.
- Evidence gaps and qualifications.
- The recommended next action.
- The accountable owner and approval boundary.
- The remaining 50% payment request, where applicable.

Do not describe supported exposure as recovered cash unless cash receipt and reconciliation are established.

## Internal operator workflow

The operator should be able to perform this sequence without editing raw database values:

1. Find the lead or engagement.
2. Verify or resolve payment.
3. Confirm the scope boundary.
4. Send or resend the records request.
5. See whether the customer opened the upload request.
6. Record or verify receipt after checking Dropbox.
7. Mark the records checked, request more records or place the engagement on hold.
8. Start the review.
9. Mark the position ready after quality check.
10. Record the final-payment request.
11. Record final payment.
12. Record delivery.
13. Close the engagement or create a separately linked extension.

Every operator action must require a note when the transition changes responsibility, pauses work, requests more evidence, requests payment, delivers the brief or closes the engagement.

## Security and authorization requirements

- Customer-side events must require the existing handoff token and must be scoped to the relevant engagement.
- Operator-only transitions must require the repository’s existing authenticated admin or reviewer authorization.
- Payment references and customer data must not be exposed through unauthenticated list endpoints.
- A customer must not be able to mark their own records as `records_received`, `records_checked`, `review_in_progress`, `position_ready`, `final_payment_received`, `delivered` or `closed`.
- Store only the minimum data needed for the engagement.
- Do not request or store passwords, MFA codes, bank credentials or unrestricted administrator access.
- Preserve an audit trail. Do not overwrite the only record of a previous state.
- Make payment and status operations idempotent.

## Notifications and failure behavior

Every external notification must have a delivery result or an operational retry path. If email delivery fails:

- Keep the lifecycle state unchanged.
- Record the notification failure.
- Show the operator that the customer still needs to be contacted.
- Allow a retry without duplicating the transition or creating a duplicate engagement.

If Dropbox cannot be verified:

- Keep the state at `upload_confirmed` or `on_hold`.
- Do not advance to `records_received`.
- Record the verification issue and follow-up date.

If a payment cannot be matched:

- Use `payment_exception`.
- Do not begin review work.
- Show the Paystack reference and mismatch reason to the authorized operator only.

## Tests and acceptance criteria

Add automated tests for:

- Creating a free position-check intake.
- Creating a paid-review intake.
- Idempotent payment verification.
- Rejecting duplicate payment references.
- Confirming a complete scope.
- Rejecting incomplete scope confirmation.
- Customer upload-opened transition.
- Customer upload-confirmed transition.
- Preventing the customer from marking receipt as verified.
- Operator verification of receipt.
- Records-checked transition.
- More-records branch and return to records received.
- On-hold transition with required reason and follow-up date.
- Review-in-progress transition.
- Position-ready transition.
- Final-payment-requested transition.
- Final-payment-received transition.
- Delivery transition with document reference.
- Closeout transition.
- Extension requiring a separate scope reference.
- Cancellation requiring a reason.
- Invalid transition rejection.
- Audit-event creation for every successful transition.
- Replaying the same request without duplicate state changes.
- Unauthorized operator transition rejection.
- Failed notification retry behavior.

The implementation is complete when:

1. A paid review can be created, payment-verified, scoped and handed off to records without manual database editing.
2. Customer upload signals remain separate from Margin verification.
3. An authorized operator can advance the review through records, investigation, delivery, payment and closeout.
4. Every transition has an audit event and actor.
5. Missing records and holds are visible with an owner and follow-up date.
6. Final payment and document delivery are separately tracked.
7. Extensions are separate from the original scope.
8. Invalid and unauthorized transitions are rejected.
9. The admin view shows the current state, next action and history.
10. The customer receives accurate status communication and no message claims that work has started before records are checked.
11. Existing free position-check and paid-review routes continue to build successfully.
12. Tests pass, the production build passes, and the implementation is committed and pushed.

## Definition of done

Do not stop after adding types or frontend labels. The task is done only when the persistence layer, API authorization, transition validation, audit history, operator workflow, notifications and tests work together.

The final response should report:

- Files and backend resources changed.
- Database or schema migration applied.
- API endpoints added or changed.
- Operator workflow available.
- Customer notifications implemented.
- Tests run and results.
- Build result.
- Commit hash and pushed branch.
- Any explicitly documented limitation that remains.
