# Margin Demo: End-to-End Narrative Report

## The demo in one sentence

The demo begins with a quarter-close exception that nobody can safely sign off, then follows Margin as it turns a provider-reported recovery into a defensible financial position: what is supported, what is not, what remains unresolved, who owns the next action, what the customer must approve, and whether the outcome is actually closed.

This is not a tour of Margin features. It is a controlled answer to the question a finance controller is already carrying:

> **How much of this reported recovery can I actually count, defend, and close?**

## The financial question behind the story

The case is an FBA inventory reimbursement for Q1. A provider reports **$42,800 recovered**. That sounds like the answer until Finance tries to close the period.

The controller cannot simply accept the provider's number because the records do not yet agree. An Amazon case may be approved, but approval is not proof of payment. A settlement may exist, but a settlement line is not necessarily a reconciled cash receipt. A payout may be expected, but not located. A ledger may contain a related entry, but not one that proves the reimbursement landed and was treated correctly.

The demo therefore separates the reported amount into financial states:

- **$31,400** — paid and reconciled
- **$4,200** — approved, payment not verified
- **$3,600** — reversed or offset
- **$2,100** — incomplete evidence
- **$1,500** — no action justified
- **$6,300** — remaining unresolved position or residual across the classifications above; it is not an additional category to add on top

The answer is not that Margin found $42,800 of cash. The answer is that Margin established which parts of the reported number can be treated as supported, which require work, which are no longer actionable, and which remain unresolved.

---

## Introduction Scene — The close exception lands on the controller's desk

The introduction is the interruption before the workspace opens.

A controller is not shown an abstract “financial question.” They receive a close exception: an Amazon EU reimbursement connected to a specific ASIN and units that cannot be matched to a payout. Finance sign-off is requested. The item has been open for days, has accumulated follow-ups, and has moved between owners.

This creates the emotional starting point:

> **The provider says recovered. Finance cannot prove the cash. The quarter is waiting for a decision.**

The typewritten line establishes the seriousness of the event. The notification then exposes the contradiction in stages. The amount appears with a check, followed by the case, settlement, payout, ledger, current-state, ownership, and closure facts. The source-record timeline shows that the answer is distributed across multiple records rather than living in the provider's headline.

The introduction exists to create pressure before Margin appears as the solution. The controller should feel that Investigate is not a product-tour button. It means:

> **Take this exception off my close list and establish what actually happened.**

After the source records are acknowledged, the cursor activates Investigate and hands the user into the real Margin workspace.

### Important continuity item

The current introduction uses **Amazon EU**, a specific ASIN, and provider case `1842`, while the main demo case context currently uses **Amazon US** and Avenrow Commerce Group The final version should choose one marketplace and carry it consistently from the introduction through Scene 10. The narrative is strongest when the controller never wonders whether the introduction and workspace are different cases.

---

## Scene 1 — The unresolved question becomes a Margin case

Scene 1 is where the interruption becomes an owned financial investigation.

The controller sees the reported recovery in the context of a case, not as an isolated notification. The key shift is from:

> “A provider says this was recovered.”

to:

> “This is now a financial question that needs a defensible answer.”

The scene establishes the starting state: reported, unverified, no established owner, and no established closure. It gives the controller a place to begin without pretending that the answer is already known.

The purpose of Scene 1 is recognition and case intake. Margin is not claiming success yet. It is accepting responsibility for examining the question.

---

## Scene 2 — The investigation is bounded before it begins

Scene 2 prevents the demo from becoming a vague promise to “look into everything.”

Margin defines the boundary around one account, one marketplace, one entity, one period, and one question. It identifies which records are required, which records are available, and which record is missing or incomplete.

This matters to a controller because undefined investigations create more work than they remove. A bounded review tells Finance:

- What is being examined
- What is outside scope
- What evidence is required
- What can be concluded from the available records
- What cannot yet be concluded

The scene proves that Margin is disciplined before it is ambitious. The work begins read-only and evidence-first.

---

## Scene 3 — The evidence chain is reconstructed across systems

Scene 3 answers the question, “Where did this number come from, and how does it connect to the underlying event?”

The reported recovery is connected to the operational and financial trail: inventory movement, Amazon case history, provider reporting, settlement records, payout records, and accounting treatment.

The goal is not to display six documents. The goal is to show that the documents become useful only when their relationships are reconstructed.

### Why Gmail is used here

Gmail represents the evidence that lives in correspondence rather than in a structured finance system. Amazon Seller Support may say that a case was approved, request additional evidence, or refer to a settlement period. That message is important, but it is not the same as proof that cash was paid and reconciled.

The Gmail handoff makes a critical point visible:

> **A source system can contain an important fact without containing the final financial truth.**

Margin temporarily enters the external evidence source, examines the relevant case correspondence, and brings the useful fact back into the investigation. The story is not “Margin has a Gmail integration.” The story is:

> “The case email explains what Amazon approved, but Finance still needs to connect that approval to settlement, payout, and ledger evidence.”

Gmail is therefore used to show the origin of evidence and the limits of that evidence.

---

## Scene 4 — The reported number is classified into real financial states

Scene 4 is the first major trust moment.

Instead of preserving the provider's `$42,800` as one positive recovery number, Margin separates it into states that mean different things financially.

This is where the demo makes a distinction a controller immediately understands:

- Approved is not paid.
- Paid is not reconciled.
- Reversed is not recoverable cash.
- Missing evidence is not a conclusion.
- No action justified is not an accidental omission.

The scene changes the question from “How much did the provider recover?” to:

> **How much is supported as money received and reconciled, how much is still a controlled action, and how much should not be counted?**

The classification is deliberately less flattering than a recovery dashboard. That is what makes it credible.

---

## Scene 5 — The position is written in plain language

A classification table is not enough for a controller, CFO, founder, auditor, or operating owner. Scene 5 turns the evidence into a position that can be understood and repeated outside the product.

The position explains what the provider-reported amount means in plain language and makes the boundary of certainty visible. The business can now say what is supported, what is not supported, what remains unresolved, and why.

The purpose is portability. The answer should survive a meeting, a close review, a provider challenge, or a handoff to another team. Margin is not merely showing calculations; it is producing a conclusion with an evidence boundary.

---

## Scene 6 — The unresolved work receives an owner

Once the position is known, the demo moves from investigation to accountability.

Scene 6 assigns the next action according to the financial state:

- Margin traces the `$4,200` payout and carries the follow-through.
- Customer Finance handles the `$3,600` ledger treatment.
- Customer Operations supplies the missing `$2,100` evidence.
- The `$1,500` item is closed with a rationale because no further action is justified.

This scene answers the controller's practical question:

> **Who is going to remove this from my responsibility, and what exactly will they do?**

The value is not just finding the discrepancy. It is carrying the work to the next accountable state without turning every item into a generic task.

---

## Scene 7 — The operating handoff reaches the real team

Scene 7 makes the ownership boundary operational.

Margin can prepare the evidence, define the action, and carry the investigation, but the customer's Finance and Operations teams still own decisions and responsibilities that belong to them.

### Why Slack is used here

Slack represents the place where operational ownership is actually acknowledged. A task written inside Margin is not enough if the people responsible for the next move do not see it, understand it, or accept it.

The Finance Control Slack handoff shows the responsibility split in the language of the operating team:

- Margin owns the payout trace.
- Finance owns the ledger treatment.
- Operations owns the missing evidence.
- One amount is closed with rationale rather than passed forward indefinitely.

The story is not “Margin replaces Slack.” It is:

> **Margin establishes the financial position and makes the next action explicit; Slack shows that the responsibility has reached the people who must act.**

Slack is used to prove that Margin's work survives outside the product and enters the customer's existing operating rhythm.

---

## Scene 8 — Approval is requested without taking authority away

Scene 8 creates a controlled approval boundary around the defined follow-through.

The evidence changes as payout records, Amazon responses, settlement matches, reversal checks, and ledger treatment are reviewed. The status of the `$4,200` item can move only when the evidence supports that change.

The scene also makes clear what Margin is not allowed to do without customer authority: change an account, make an external submission, expand scope, or make a consequential commercial decision.

### Why the second Slack handoff is used here

The second Slack handoff is not a duplicate of Scene 7. Scene 7 is about operational ownership. Scene 8 is about customer approval.

The controller or customer representative approves a defined follow-through with a defined boundary. The approval does not become a blank cheque. It authorizes the specified work and preserves customer control over consequential actions.

The story is:

> **Margin carries the investigation, but the customer decides when the defined next action is authorized.**

This is particularly important for a finance controller because it separates evidence work from financial authority.

---

## Scene 9 — The answer becomes a durable financial record

Scene 9 ensures that the work does not disappear into a finished presentation or a closed Slack thread.

Margin creates a durable Financial Position Record containing the question examined, the boundary, evidence lineage, classifications, state history, ownership, approved action, unresolved items, closure condition, and final outcome.

The same underlying position can be viewed by different roles without changing the conclusion:

- Finance sees the supported position and unresolved exposure.
- Operations sees the work they own.
- The provider sees the verification record.
- Executives see the concise financial conclusion.
- An evidence reviewer sees the lineage behind the conclusion.

This is the answer to the controller's recurring nightmare:

> “Will I have to reconstruct this whole story again next month?”

A durable position record means the business can carry the established truth forward instead of reopening the same question from scratch.

---

## Scene 10 — The next step is chosen by the position

The demo ends by refusing to force a recovery outcome.

The position determines the next justified action:

- Start a bounded Financial Position Review.
- Continue defined follow-through.
- Take no further action where the evidence does not justify more work.

This is the commercial close, but it is not a generic “book a demo” moment. The buyer has just seen why undefined work is dangerous and why a bounded first step is easier to approve.

The final message is:

> **Start with one financial question. Establish what the records support. Then commit only to the responsibility the position justifies.**

---

## The controller's “How much?” moment

The demo should be designed around the moment when the finance controller asks:

> **How much?**

There are several meanings behind that question, and the demo answers each one.

### How much was reported?

The provider reported **$42,800 recovered**.

### How much can I currently treat as paid and reconciled?

**$31,400** is supported as paid and reconciled.

### How much is approved but not yet safe to count as cash?

**$4,200** remains approved, but payment is not verified.

### How much was reversed or offset?

**$3,600** is classified as reversed or offset.

### How much still needs evidence?

**$2,100** has incomplete evidence.

### How much needs no further action?

**$1,500** is closed with rationale.

### How much remains unresolved?

The remaining unresolved position is **$6,300**, a residual across the classifications above—not an additional amount to add on top.

That distinction is the heart of the product value. Margin does not answer “How much?” with the largest available number. It answers with the amount's financial state and the evidence supporting that state.

---

## The demo's real payoff

By the end, the controller should not feel that Margin has promised to recover every dollar. They should feel that Margin has removed an unanswered financial question from their team and replaced it with:

- A defined boundary
- Connected evidence
- A classified position
- A plain-language conclusion
- Named ownership
- An explicit approval boundary
- Verified or still-unresolved outcomes
- A durable record
- A justified next step

The emotional transformation is:

> **Before Margin:** “I cannot safely close this, but I cannot keep carrying it.”

> **After Margin:** “I know what is supported, what is not, who owns the next action, and what I can honestly report.”

That is the cook of the demo: not a tour of software, but the controlled conversion of a reported recovery into a defensible financial position.
