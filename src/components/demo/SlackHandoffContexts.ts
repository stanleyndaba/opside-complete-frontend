import type { SlackDemoContext } from "@/pages/SlackInterface";

export const financeControlSlackContext: SlackDemoContext = {
  workspaceName: "Example Holdings Inc.",
  activeChannel: "finance-fba-reconciliation",
  channelDescription: "Case 1842 · $42,800 Q1 baseline · Pre-scoped handoff",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "9:14 AM",
      text: "Q1 FBA Recovery Position — Action Dispatch (Case 1842 · $42,800 Baseline). The $31,400 is paid and reconciled; retain rationale for the $1,500 no-action item.",
      documents: ["Q1 Position", "Action Dispatch"],
    },
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "9:16 AM",
      text: "Margin (Proposed Trace): the defined $4,200 payout trace awaits customer acceptance before work begins; execution is not underway.",
      documents: ["Payout Trace", "5-Day Window"],
    },
    {
      author: "Customer finance",
      initials: "FO",
      color: "#e8a34b",
      avatar: "/demo-headshot-finance.png",
      time: "9:19 AM",
      text: "@finance-control: review and record the $3,600 reversal/offset ledger treatment for Q1 close; component details remain unspecified until source evidence supports them.",
      documents: ["GL Adjustment", "Q1 Close"],
    },
    {
      author: "Customer operations",
      initials: "CO",
      color: "#5da5cf",
      avatar: "/demo-headshot-operations.png",
      time: "9:23 AM",
      text: "@ops-inventory: provide source evidence for the $2,100 incomplete-evidence item; note what is supplied, what remains missing, and classification impact.",
      documents: ["Missing Records", "Unit-Level IDs"],
    },
    {
      author: "Controller · Financial Control",
      initials: "FC",
      color: "#b56bc1",
      time: "9:31 AM",
      text: "The open hold is $6,300 ($4,200 + $2,100) inside the $42,800 baseline—not additional cash. Slack coordinates ownership without giving Margin ledger write access or external authority.",
      documents: ["$6,300 Open Hold", "Ownership Boundary"],
    },
  ],
};

export const settlementReviewSlackContext: SlackDemoContext = {
  workspaceName: "Example Holdings Inc.",
  activeChannel: "q1-close-settlement-review",
  channelDescription: "Case 1842 · Approval status pending",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "10:02 AM",
      text: "Q1 Reimbursement Position — Draft Preview (MRG-FPR-1842-Q1). Supported paid and reconciled: $31,400 in this demo position; customer Finance retains close treatment for review only.",
      documents: ["Position Record", "Draft Position"],
    },
    {
      author: "Controller",
      initials: "FC",
      color: "#b56bc1",
      time: "10:06 AM",
      text: "Open position under hold: $6,300 ($4,200 unverified payout + $2,100 incomplete evidence). Do not treat $42,800 as recovered cash. The defined Margin payout trace remains proposed and requires customer approval and explicit scope acceptance before any work begins.",
      documents: ["$6,300 Open Hold", "Limited Scope"],
    },
    {
      author: "Controller",
      initials: "FC",
      color: "#b56bc1",
      time: "10:08 AM",
      text: "No Seller Central changes, unapproved filings, or scope expansion. Every decision remains tied to the current position MRG-FPR-1842-Q1; the headline number must not drift across Finance, Operations, or Leadership channels.",
      documents: ["Mandate Boundary", "Single Source of Truth"],
    },
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "10:10 AM",
      text: "Proposed. I’ll carry the defined payout-trace request within the bounded scope after you accept. Customer authority remains required for Seller Central changes, filings, ledger decisions, and added scope.",
      documents: ["Authority Record", "Follow-Through"],
    },
  ],
};
