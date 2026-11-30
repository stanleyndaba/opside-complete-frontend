import type { SlackDemoContext } from "@/pages/SlackInterface";

export const financeControlSlackContext: SlackDemoContext = {
  workspaceName: "Example Holdings Inc.",
  activeChannel: "finance-control",
  channelDescription: "Q1 reimbursement ownership handoff",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      text: "Ownership confirmed for the Q1 reimbursement position. Margin owns the $4,200 payout trace. Finance owns the $3,600 ledger treatment. Operations owns the missing evidence for $2,100. The $1,500 item is closed with rationale.",
    },
    {
      author: "Finance Operations",
      initials: "FO",
      color: "#e8a34b",
      text: "Ownership confirmed. We’ll handle the ledger treatment and route the missing evidence to Operations. Margin can continue the payout trace within scope.",
    },
  ],
};

export const settlementReviewSlackContext: SlackDemoContext = {
  workspaceName: "Example Holdings Inc.",
  activeChannel: "settlement-review",
  channelDescription: "Defined follow-through approval",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      text: "Defined follow-through is ready for approval. Scope: trace the $4,200 approved-but-unverified payment position, maintain the evidence record, and document the outcome. No account changes, external submission, or expanded scope included.",
    },
    {
      author: "Controller",
      initials: "FC",
      color: "#b56bc1",
      text: "Approved within the stated boundary. Margin may continue the payout trace and maintain the case record. Any external submission or additional scope requires separate approval.",
    },
  ],
};
