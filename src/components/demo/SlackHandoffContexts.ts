import type { SlackDemoContext } from "@/pages/SlackInterface";

export const financeControlSlackContext: SlackDemoContext = {
  workspaceName: "Avenrow Commerce Group",
  activeChannel: "finance-fba-reconciliation",
  channelDescription: "Case 1842 · $42,800 Q1 baseline · Pre-scoped handoff",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "9:14 AM",
      text: "Q1 FBA Recovery Position — Action Dispatch (Case 1842 · $42,800 Baseline). Settled core ($31,400 paid and reconciled) and closed non-action ($1,500) require no action.",
      documents: ["Q1 Position", "Action Dispatch"],
    },
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "9:16 AM",
      text: "Margin (Active Trace): tracing the $4,200 approved/unverified payout across settlement and provider records within a five-business-day window.",
      documents: ["Payout Trace", "5-Day Window"],
    },
    {
      author: "Customer finance",
      initials: "FO",
      color: "#e8a34b",
      avatar: "/demo-headshot-finance.png",
      time: "9:19 AM",
      text: "@finance-control: post the $3,600 reversal/offset adjustment in the GL ahead of Q1 close ($2,100 movement reversal + $1,500 settlement offset).",
      documents: ["GL Adjustment", "Q1 Close"],
    },
    {
      author: "Customer operations",
      initials: "CO",
      color: "#5da5cf",
      avatar: "/demo-headshot-operations.png",
      time: "9:23 AM",
      text: "@ops-inventory: pull the $2,100 missing records within five business days ($1,450 settlement-batch payout detail + $650 unit-level reimbursement IDs).",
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
  workspaceName: "Avenrow Commerce Group",
  activeChannel: "q1-close-settlement-review",
  channelDescription: "Record MRG-FPR-1842-Q1 · Limited execution authorized",
  messages: [
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "10:02 AM",
      text: "Q1 Reimbursement Position Locked for Follow-Through (MRG-FPR-1842-Q1). Reconciled and close-ready: $31,400 (73.4% of the $42,800 baseline — payout, settlement, and ledger aligned).",
      documents: ["Position Record", "Close-Ready Core"],
    },
    {
      author: "Controller",
      initials: "FC",
      color: "#b56bc1",
      time: "10:06 AM",
      text: "Open position under hold: $6,300 ($4,200 unverified payout + $2,100 incomplete evidence). Do not treat $42,800 as fully recovered cash. Approved Margin scope is limited to the five-day payout trace and follow-up on the $4,200 item only.",
      documents: ["$6,300 Open Hold", "Limited Scope"],
    },
    {
      author: "Controller",
      initials: "FC",
      color: "#b56bc1",
      time: "10:08 AM",
      text: "No Seller Central changes, unapproved filings, or scope expansion. Every decision remains tied to the locked record MRG-FPR-1842-Q1; the headline number must not drift across Finance, Operations, or Leadership channels.",
      documents: ["Mandate Boundary", "Single Source of Truth"],
    },
    {
      author: "Margin",
      initials: "M",
      color: "#e8a34b",
      time: "10:10 AM",
      text: "Recorded. I’ll carry the defined payout trace forward within the limited execution mandate. Customer authority remains required for Seller Central changes, filings, ledger decisions, and any additional scope.",
      documents: ["Authority Record", "Follow-Through"],
    },
  ],
};
