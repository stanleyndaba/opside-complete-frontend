import { AlertTriangle, Check, Info, Mail, MousePointer2, Search, Store, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

type PositionTone = "cobalt" | "orange" | "indigo" | "neutral" | "warning";

type PositionState = {
  amount: string;
  label: string;
  note: string;
  evidence: string;
  tone: PositionTone;
};

type DrillDownId = "unverified-cash" | "reversal-offset" | "incomplete-evidence" | "no-action";

type DrillDownModel = {
  id: DrillDownId;
  amount: string;
  percentage: string;
  title: string;
  hold: string;
  framing: string;
  lineage: { label: string; detail: string }[];
  rows: { reference: string; present: string; missing: string; amount: string; disposition: string }[];
  rule: string;
  requiredCheck: string;
  clearance?: string[];
  actions: string[];
};

const positionStates: PositionState[] = [
  { amount: "$31,400", label: "Paid and reconciled", note: "Payment and ledger treatment agree", evidence: "Payout + settlement + ledger", tone: "cobalt" },
  { amount: "$4,200", label: "Approved, payment not verified", note: "Action required before recognition", evidence: "Approval record + payout gap", tone: "orange" },
  { amount: "$3,600", label: "Reversed or offset", note: "Later movement reduces the supported position", evidence: "Settlement + reversal check", tone: "warning" },
  { amount: "$2,100", label: "Incomplete evidence", note: "The record set cannot support a conclusion", evidence: "Missing payout detail", tone: "neutral" },
  { amount: "$1,500", label: "No action justified", note: "Under examination with no supported action", evidence: "Evidence review", tone: "indigo" },
];

const openPositionState: PositionState = {
  amount: "$6,300",
  label: "Open position requiring further evidence",
  note: "$4,200 payment not verified + $2,100 incomplete evidence",
  evidence: "Included within the $42,800 baseline",
  tone: "warning",
};

const drillDowns: Record<DrillDownId, DrillDownModel> = {
  "unverified-cash": {
    id: "unverified-cash",
    amount: "$4,200",
    percentage: "9.8%",
    title: "Approved, payment not verified",
    hold: "Unverified cash leg",
    framing: "Approval or reimbursement authorization is visible, but cash receipt or settlement disbursement has not yet been confirmed.",
    lineage: [
      { label: "Approval / reimbursement record", detail: "Authorization visible" },
      { label: "Settlement batch / payout link", detail: "Gap" },
      { label: "Bank / GL cash clearing", detail: "Unconfirmed" },
    ],
    rows: [
      { reference: "Unlinked Reimbursement #1", present: "Reimbursement log entry (Q1 2026)", missing: "No matching settlement batch payout ID or bank deposit trace tied to the account", amount: "$2,850", disposition: "Hold — Payout unmatched" },
      { reference: "Pending Settlement Leg #2", present: "Reimbursement approval + settlement window reference", missing: "Settlement batch payout / bank clearing confirmation not yet matched to ledger", amount: "$1,350", disposition: "Hold — Clearing unverified" },
    ],
    rule: "Do not treat portal or report approval as collected cash until payout and ledger tie out.",
    requiredCheck: "Match reimbursement IDs to settlement batch disbursements and bank deposit credits.",
    actions: ["Match payout / bank trace", "Keep under verification hold"],
  },
  "reversal-offset": {
    id: "reversal-offset",
    amount: "$3,600",
    percentage: "8.4%",
    title: "Reversed or offset",
    hold: "Reduced / offset exposure",
    framing: "An earlier recovery or reimbursement leg was later offset, clawed back, or counter-adjusted by subsequent movement or settlement activity.",
    lineage: [
      { label: "Initial recovery / reimbursement", detail: "Original support" },
      { label: "Subsequent movement / settlement offset", detail: "Counter-adjustment" },
      { label: "Net supported position", detail: "Reduced" },
    ],
    rows: [
      { reference: "Inventory / Movement Reversal", present: "Reimbursement record + subsequent inventory movement log", missing: "Later inventory adjustment or movement reversed or superseded the earlier unit shortage", amount: "$2,100", disposition: "Hold — Reversal confirmed" },
      { reference: "Settlement / Fee Offset", present: "Settlement ledger + adjustment / offset entry", missing: "Subsequent settlement offset or clawback reduced net recovery entitlement", amount: "$1,500", disposition: "Hold — Offset applied" },
    ],
    rule: "Carry reversals and offsets explicitly so the controller does not overstate recoverable or closeable income.",
    requiredCheck: "Confirm whether the offset or reversal falls inside Q1 2026 or crosses into an adjacent period, then update ERP or ledger treatment accordingly.",
    actions: ["Post ledger adjustment / offset", "Flag cross-period review"],
  },
  "incomplete-evidence": {
    id: "incomplete-evidence",
    amount: "$2,100",
    percentage: "4.9% of total · 33.3% of $6,300 open position",
    title: "Incomplete evidence",
    hold: "Evidentiary blocker",
    framing: "Partial event trail exists in provider and operational records, but missing source documentation prevents Margin from proving payout arrival or net ledger treatment.",
    lineage: [
      { label: "Provider claim / event reference", detail: "Present" },
      { label: "Settlement batch payout detail", detail: "Missing" },
      { label: "Ledger & close determination", detail: "Blocked" },
    ],
    rows: [
      { reference: "Unclosed Settlement Window #1", present: "Provider report reference + Q1 2026 inventory / case log (Case 1842)", missing: "Settlement batch payout detail for 1 settlement period: credit, fee netting, or roll-forward cannot be confirmed", amount: "$1,450", disposition: "Hold — Missing payout detail" },
      { reference: "Unmapped Claim Line #2", present: "Summary provider recovery line (ASIN B0MARGIN42)", missing: "Underlying Amazon reimbursement ID and unit-level breakdown cannot tie the lump-sum claim to a specific Seller Central event", amount: "$650", disposition: "Hold — Unmapped event lineage" },
    ],
    rule: "An unsupported slice stays quarantined as incomplete evidence—never rounded into recognized income or quietly written off without rationale.",
    requiredCheck: "Generate a targeted evidence request naming only the two missing artifacts and keep the slice quarantined until both arrive.",
    clearance: ["Upload or ingest the missing settlement batch payout report for the open Q1 2026 period ($1,450).", "Supply the provider's unit-level reimbursement schedule or Amazon reimbursement IDs for the lump-sum claim line ($650)."],
    actions: ["Generate targeted evidence request", "Keep quarantined · reclassify upon receipt"],
  },
  "no-action": {
    id: "no-action",
    amount: "$1,500",
    percentage: "3.5% of total",
    title: "No action justified",
    hold: "Substantiated Non-Action",
    framing: "Available inbound, receiving, settlement, reimbursement, and ledger records were reviewed with no supported recovery or dispute action found.",
    lineage: [
      { label: "Reported Claim Line", detail: "Present" },
      { label: "Cross-Record & Period Audit", detail: "Checked" },
      { label: "No Substantiated Claim", detail: "Close With Rationale" },
    ],
    rows: [
      { reference: "Non-Recoverable / Already Accounted Line #1", present: "Settlement & reimbursement logs (Q1 2026)", missing: "Already accounted for or outside recoverable reimbursement rules; pursuing a claim has no evidentiary support", amount: "$900", disposition: "Close with rationale — No action" },
      { reference: "Unbacked / Out-of-Scope Claim Line #2", present: "Inbound, receiving & ERP variance records", missing: "No underlying variance or qualifying event supports this reported amount in the reviewed Q1 trail", amount: "$600", disposition: "Close with rationale — Substantiated non-action" },
    ],
    rule: "Document why no action is taken so reviewers and auditors see an intentional determination rather than an oversight.",
    requiredCheck: "Confirm the available Q1 trail was checked across inbound, receiving, settlement, reimbursement, and ledger records.",
    actions: ["Record close rationale", "Re-open if new evidence arrives"],
  },
};

const toneStyles: Record<PositionTone, { border: string; background: string; dot: string; amount: string; label: string }> = {
  cobalt: { border: "#BBD8F2", background: "#F8FBFE", dot: "#0B74DE", amount: "#0B5FAF", label: "#3F6D95" },
  orange: { border: "#EBD1AE", background: "#FFFBF5", dot: "#C97823", amount: "#A55F17", label: "#97662F" },
  indigo: { border: "#D2D4F0", background: "#FAFAFF", dot: "#5A61B9", amount: "#4C54A5", label: "#656BA8" },
  neutral: { border: "#E0E0E0", background: "#FCFCFC", dot: "#858787", amount: "#5E6061", label: "#77797A" },
  warning: { border: "#E5CACA", background: "#FFF9F9", dot: "#A45757", amount: "#944A4A", label: "#905F5F" },
};

function Navbar() {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-[#E1E1E1] bg-white px-5 sm:px-7 lg:px-9">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#18191A] text-[12px] font-semibold text-white">M</div>
        <span className="brand-wordmark text-[17px] text-[#18191A]">Margin</span>
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden h-9 w-[clamp(180px,26vw,330px)] items-center gap-2 rounded-[8px] border border-[#DEDEDE] bg-[#FAFAFA] px-3 sm:flex">
          <Search className="h-4 w-4 text-[#858787]" strokeWidth={1.65} />
          <span className="h-3 w-px bg-[#E6E6E6]" />
        </div>
        <Store className="h-[18px] w-[18px] text-[#5E6061]" strokeWidth={1.7} />
        <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#D8D8D8] bg-white text-[#272829]">
          <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
        </div>
      </div>
    </header>
  );
}

function PositionHeader({ committed, reducedMotion, title }: { committed: boolean; reducedMotion: boolean; title: string }) {
  return (
    <div className="border-b border-[#AABBC5] pb-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Financial states</h1>
          <p className="mt-2 text-[11px] text-[#77797A]">{title}</p>
        </div>
        <dl className="grid grid-cols-2 border-y border-[#DCE5EA] text-right">
          <div className="px-4 py-2"><dt className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#7C8991]">Provider-reported recovery</dt><dd className="mt-1 text-[16px] font-semibold tracking-tight text-[#222425]">$42,800</dd></div>
          <div className="border-l border-[#DCE5EA] px-4 py-2"><dt className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#7C8991]">Case reference</dt><dd className="mt-1 text-[12px] font-semibold tracking-tight text-[#222425]">1842</dd></div>
        </dl>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7ECEF] pt-3">
        <p className="max-w-[650px] text-[12px] leading-5 text-[#77797A]">Margin-established position: classified by evidence state.</p>
        <motion.span animate={committed ? { backgroundColor: "#F0F4FF", color: "#515AA7", borderColor: "#D4D8F0" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }} transition={{ duration: reducedMotion ? 0 : 0.3 }} className="rounded-full border px-3 py-1.5 text-[11px]">{committed ? "Position classified" : "Classifying states"}</motion.span>
      </div>
    </div>
  );
}

function StateCard({ state, index, visibleCount, reducedMotion, onDrillDown }: { state: PositionState; index: number; visibleCount: number; reducedMotion: boolean; onDrillDown?: () => void }) {
  const visible = index < visibleCount;
  const styles = toneStyles[state.tone];

  return (
    <AnimatePresence initial={!reducedMotion}>
      {visible ? (
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, x: -12, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-5 sm:pl-6"
        >
          {index < positionStates.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
          <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
          <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "Opening state establishes the supported financial position." : `Independent state follows ${positionStates[index - 1].label} · ${positionStates[index - 1].evidence}.`}</p>
            <div className={`flex items-start gap-3 px-3 py-3 sm:px-4 ${onDrillDown ? "cursor-pointer transition-colors hover:bg-[#FFFCF8]" : ""}`} onClick={onDrillDown} onKeyDown={onDrillDown ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onDrillDown(); } } : undefined} role={onDrillDown ? "button" : undefined} tabIndex={onDrillDown ? 0 : undefined}>
            <div style={{ backgroundColor: styles.background, color: styles.dot }} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px]"><Check className="h-3.5 w-3.5" strokeWidth={2.6} /></div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="min-w-0 text-[11px] font-semibold tracking-tight text-[#36404A]"><span style={{ color: styles.amount }} className="mr-2 text-[13px] font-semibold tracking-tight">{state.amount}</span>{state.label}</h3>
              </div>
              <p style={{ color: styles.label }} className="mt-1 text-[11px] leading-4">{state.note}</p>
                <p className="mt-1 text-[10px] tracking-tight text-[#9AA7B0]">Evidence basis: {state.evidence}</p>
                {onDrillDown ? <p className="mt-2 text-[10px] font-semibold text-[#A55F17]">Open trail drill-down →</p> : null}
            </div>
          </div>
        </motion.article>
      ) : null}
    </AnimatePresence>
  );
}

function DrillDownPane({ drillDown, onClose }: { drillDown: DrillDownModel; onClose: () => void }) {
  return (
    <motion.aside initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.32 }} className="mt-5 overflow-hidden rounded-[9px] border border-[#D3DDE3] bg-white shadow-[0_12px_32px_rgba(29,48,59,0.08)]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5EAED] bg-[#FBFCFD] px-5 py-4 sm:px-6">
        <div>
          <p className="text-[10px] font-semibold text-[#7C8991]">Position drill-down</p>
          <h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#18191A]">{drillDown.amount} · {drillDown.title}</h2>
          <p className="mt-1 text-[11px] text-[#6D797F]">Parent claim: $42,800 · Slice: {drillDown.percentage} · Hold status: <span className="font-semibold text-[#A55F17]">{drillDown.hold}</span></p>
        </div>
        <button type="button" onClick={onClose} className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE4E8] bg-white text-[#69767D] transition hover:bg-[#F1F4F5]" aria-label="Close position drill-down"><X className="h-3.5 w-3.5" /></button>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <p className="max-w-[850px] text-[12px] leading-5 text-[#4F5C63]">{drillDown.framing}</p>
        <div className="mt-5">
          <p className="text-[10px] font-semibold text-[#7C8991]">Trail lineage</p>
          <div className="mt-2 flex flex-col gap-2 md:flex-row md:items-stretch">
            {drillDown.lineage.map((node, index) => <div key={node.label} className="flex min-w-0 flex-1 items-center gap-2"><div className="flex-1 rounded-[7px] border border-[#E2E9ED] bg-[#FCFDFE] px-3 py-2.5"><p className="text-[10px] font-semibold text-[#46535A]">{node.label}</p><p className={`mt-1 text-[10px] font-semibold ${node.detail === "Gap" || node.detail === "Unconfirmed" || node.detail === "Reduced" ? "text-[#A55F17]" : "text-[#4F8067]"}`}>{node.detail}</p></div>{index < drillDown.lineage.length - 1 ? <span className="hidden w-5 shrink-0 border-t border-dashed border-[#AAB9C1] md:block" aria-hidden="true" /> : null}</div>)}
          </div>
        </div>
        <div className="mt-5">
          <p className="mb-2 text-[10px] font-semibold text-[#7C8991]">Sub-items under examination</p>
          <div className="overflow-x-auto rounded-[7px] border border-[#E2E9ED]"><table className="w-full min-w-[760px] border-collapse text-left"><thead className="bg-[#F7F9FA] text-[10px] text-[#7C8991]"><tr><th className="px-3 py-2.5 font-semibold">Sub-item / ref</th><th className="px-3 py-2.5 font-semibold">Trail evidence present</th><th className="px-3 py-2.5 font-semibold">What is missing or changed</th><th className="px-3 py-2.5 text-right font-semibold">Amount</th><th className="px-3 py-2.5 font-semibold">Hold disposition</th></tr></thead><tbody>{drillDown.rows.map((row) => <tr key={row.reference} className="border-t border-[#EDF1F3] align-top text-[10px] leading-4 text-[#5D6A71]"><td className="px-3 py-3 font-semibold text-[#3E4A51]">{row.reference}</td><td className="px-3 py-3">{row.present}</td><td className="px-3 py-3">{row.missing}</td><td className="px-3 py-3 text-right text-[12px] font-semibold text-[#36404A]">{row.amount}</td><td className="px-3 py-3 font-semibold text-[#A55F17]">{row.disposition}</td></tr>)}</tbody></table></div>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)]">
          <div className="rounded-[7px] border border-[#E8CFC0] bg-[#FFF9F5] px-4 py-4"><p className="text-[10px] font-semibold text-[#A55F17]">Controller action & hold rule</p><p className="mt-2 text-[11px] leading-5 text-[#805D44]"><span className="font-semibold">Forensic rule:</span> {drillDown.rule}</p><p className="mt-2 text-[11px] leading-5 text-[#805D44]"><span className="font-semibold">Required check:</span> {drillDown.requiredCheck}</p>{drillDown.clearance ? <div className="mt-3 border-t border-[#E8CFC0] pt-3"><p className="text-[10px] font-semibold text-[#805D44]">What clears this hold</p><ul className="mt-1 space-y-1 text-[10px] leading-4 text-[#805D44]">{drillDown.clearance.map((item) => <li key={item} className="flex gap-1.5"><span className="text-[#A55F17]">•</span><span>{item}</span></li>)}</ul></div> : null}</div>
          <div className="rounded-[7px] border border-[#DCE5EA] bg-[#FBFCFD] px-4 py-4"><p className="text-[10px] font-semibold text-[#7C8991]">Next controller actions</p><ul className="mt-3 divide-y divide-[#E7ECEF]">{drillDown.actions.map((action) => <li key={action} className="py-2 text-[10px] font-medium leading-4 text-[#315F89]">{action}</li>)}</ul></div>
        </div>
      </div>
    </motion.aside>
  );
}

function CommitClassificationModal({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: (note: string) => void }) {
  const [boundaryConfirmed, setBoundaryConfirmed] = useState(false);
  const [exceptionsConfirmed, setExceptionsConfirmed] = useState(false);
  const [note, setNote] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusables = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? []);
    focusables()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onCancel(); return; }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) { event.preventDefault(); dialog?.focus(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; previouslyFocused?.focus(); };
  }, [onCancel]);
  const rows = [
    ["Paid and reconciled", "$31,400", "73.4%", "Locked as reconciled / supported"],
    ["Approved, payment not verified", "$4,200", "9.8%", "Open hold until payout / cash verified"],
    ["Reversed or offset", "$3,600", "8.4%", "Recorded as reduction / offset"],
    ["Incomplete evidence", "$2,100", "4.9%", "Open hold pending missing detail"],
    ["No action justified", "$1,500", "3.5%", "Closed — no action with rationale"],
    ["Total reconciled baseline", "$42,800", "100.0%", "Zero unallocated dollars · $6,300 ring-fenced"],
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#182026]/45 px-4 py-6 backdrop-blur-[2px]">
      <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="commit-classification-title" aria-describedby="commit-classification-description" tabIndex={-1} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="max-h-[calc(100vh-3rem)] w-full max-w-[920px] overflow-y-auto rounded-[10px] border border-[#D5DEE3] bg-white shadow-[0_24px_70px_rgba(24,32,38,0.25)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#E6EBEE] px-5 py-5 sm:px-7">
          <div><p className="text-[10px] font-semibold text-[#7C8991]">Final classification control</p><h2 id="commit-classification-title" className="mt-1 text-[18px] font-semibold tracking-tight text-[#18191A]">Commit Q1 2026 Classified Position · Case 1842 ($42,800 Baseline)</h2><p id="commit-classification-description" className="mt-2 max-w-[760px] text-[11px] leading-5 text-[#65727A]">Locks this state decomposition into the durable financial register for Avenrow Commerce Group (Amazon US · Q1 2026) while preserving open holds and audit notes.</p></div>
          <button type="button" onClick={onCancel} className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DDE4E8] text-[#69767D] transition hover:bg-[#F1F4F5]" aria-label="Close commit confirmation"><X className="h-3.5 w-3.5" /></button>
        </div>
        <div className="space-y-5 px-5 py-5 sm:px-7">
          <div><p className="mb-2 text-[10px] font-semibold text-[#7C8991]">Commitment summary · exact reconciliation</p><div className="overflow-x-auto rounded-[7px] border border-[#E2E9ED]"><table className="w-full min-w-[700px] border-collapse text-left"><thead className="bg-[#F7F9FA] text-[10px] text-[#7C8991]"><tr><th className="px-3 py-2.5 font-semibold">State / bucket</th><th className="px-3 py-2.5 text-right font-semibold">Amount</th><th className="px-3 py-2.5 text-right font-semibold">% of baseline</th><th className="px-3 py-2.5 font-semibold">Post-commit treatment</th></tr></thead><tbody>{rows.map(([state, amount, percentage, treatment], index) => <tr key={state} className={`border-t border-[#EDF1F3] text-[10px] ${index === rows.length - 1 ? "bg-[#F8FBFE] font-semibold" : ""}`}><td className="px-3 py-2.5 text-[#46535A]">{state}</td><td className="px-3 py-2.5 text-right text-[12px] font-semibold text-[#36404A]">{amount}</td><td className="px-3 py-2.5 text-right text-[#66737F]">{percentage}</td><td className="px-3 py-2.5 text-[#59676F]">{treatment}</td></tr>)}</tbody></table></div></div>
          <div className="rounded-[7px] border border-[#E4CBAE] bg-[#FFF9F1] px-4 py-4"><p className="text-[10px] font-semibold text-[#97662F]">Controller attestation & controls</p><label className="mt-3 flex cursor-pointer gap-2.5 text-[11px] leading-5 text-[#805D44]"><input type="checkbox" checked={boundaryConfirmed} onChange={(event) => setBoundaryConfirmed(event.target.checked)} className="mt-1 h-3.5 w-3.5 accent-[#A55F17]" /><span><strong>Boundary & non-duplication check:</strong> Confirmed $42,800 is decomposed without double-counting, with $6,300 ($4,200 unverified payout + $2,100 incomplete evidence) held inside the baseline and excluded from final close recognition.</span></label><label className="mt-3 flex cursor-pointer gap-2.5 text-[11px] leading-5 text-[#805D44]"><input type="checkbox" checked={exceptionsConfirmed} onChange={(event) => setExceptionsConfirmed(event.target.checked)} className="mt-1 h-3.5 w-3.5 accent-[#A55F17]" /><span><strong>Exception visibility:</strong> Confirmed the two evidence gaps / missing settlement detail remain logged and visible rather than masked.</span></label><label className="mt-4 block text-[10px] font-semibold text-[#805D44]">Controller note <span className="font-normal text-[#A07B62]">(optional)</span><textarea value={note} onChange={(event) => setNote(event.target.value)} rows={2} placeholder="Q1 position committed under investigative hold for $6,300 open items…" className="mt-1 w-full resize-y rounded-[6px] border border-[#E8CFC0] bg-white px-3 py-2 text-[11px] font-normal text-[#4F5C63] outline-none placeholder:text-[#B59A84] focus:border-[#C79B6E]" /></label></div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E6EBEE] px-5 py-4 sm:px-7"><button type="button" onClick={onCancel} className="rounded-[6px] border border-[#D9E1E5] bg-white px-3 py-2.5 text-[11px] font-semibold text-[#59676F] transition hover:bg-[#F4F6F7]">Cancel / Return to Classification</button><button type="button" disabled={!boundaryConfirmed || !exceptionsConfirmed} onClick={() => onConfirm(note)} className="rounded-[6px] bg-[#18191A] px-3.5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#303233] disabled:cursor-not-allowed disabled:opacity-40">Confirm & Commit Classified Position</button></div>
      </motion.div>
    </div>
  );
}

const forensicTrail = [
  { label: "Provider report", detail: "Reported recovery · $42,800 provider baseline", tone: "bg-[#EEF3F5] text-[#315F89]" },
  { label: "Operational event", detail: "Inventory movement · receiving delta", tone: "bg-[#F4F4F4] text-[#596164]" },
  { label: "Amazon decision", detail: "Case 1842 · approval record", tone: "bg-[#F0F4FF] text-[#515AA7]" },
  { label: "Settlement and payout", detail: "Settlement line · cash path", tone: "bg-[#EEF7F0] text-[#3F6B4E]" },
  { label: "Reversal check", detail: "Reconciliation hold", tone: "bg-[#FFF4E8] text-[#97662F]" },
  { label: "Ledger treatment", detail: "Reversal check · ledger treatment", tone: "bg-[#EEF3F5] text-[#596164]" },
];

const forensicBranches = [
  ["$31,400", "Paid and reconciled", "Payout + settlement + ledger agree", "Supported close"],
  ["$4,200", "Approved, payment not verified", "Approval record → payout gap", "Investigative hold"],
  ["$3,600", "Reversed or offset", "Settlement → later movement", "Ledger correction"],
  ["$2,100", "Incomplete evidence", "Missing payout detail", "Evidence request"],
  ["$1,500", "No action justified", "Evidence review", "Close with rationale"],
];

function ForensicEvidenceTrail({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`${compact ? "mt-5" : "mt-5"} overflow-hidden rounded-[8px] border border-[#D4DDE3] bg-white`}>
      <div className="border-b border-[#E5EAED] px-5 pb-4 pt-5 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold text-[#7C8991]">Forensic evidence trail</p>
            <h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#18191A]">How the position was born from the records</h2>
            <p className="mt-1 max-w-[720px] text-[11px] leading-5 text-[#6D797F]">The reported amount is not treated as one outcome. Each classified state is downstream of a specific connected record path.</p>
          </div>
          <span className="rounded-full border border-[#E4CBAE] bg-[#FFF9F1] px-2.5 py-1 text-[10px] font-semibold text-[#97662F]">Investigative hold active</span>
        </div>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
          {forensicTrail.map((node, index) => (
            <div key={node.label} className="flex items-center gap-2 md:min-w-0 md:flex-1">
              <div className={`min-w-0 flex-1 rounded-[7px] px-3 py-2.5 ${node.tone}`}>
                <p className="text-[10px] font-semibold tracking-tight">{node.label}</p>
                <p className="mt-1 text-[10px] leading-4 opacity-80">{node.detail}</p>
              </div>
              {index < forensicTrail.length - 1 ? <span className="hidden h-px flex-1 border-t border-dashed border-[#AAB9C1] md:block" aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-2 border-t border-dashed border-[#D7E0E5] pt-4">
          {forensicBranches.map(([amount, state, basis, consequence], index) => (
            <div key={state} className="grid gap-2 rounded-[7px] border border-[#EDF1F3] bg-[#FCFDFE] px-3 py-2.5 sm:grid-cols-[92px_minmax(150px,0.9fr)_minmax(180px,1.2fr)_130px] sm:items-center">
              <span className="text-[13px] font-semibold tracking-tight text-[#36404A]">{amount}</span>
              <span className="text-[10px] font-semibold text-[#4C5961]"><span className="mr-1.5 text-[#AAB4BA]">{String(index + 1).padStart(2, "0")}</span>{state}</span>
              <span className="text-[10px] leading-4 text-[#6D797F]"><span className="mr-1 text-[#AAB4BA]">derived from</span>{basis}</span>
              <span className={`text-[10px] font-semibold ${consequence === "Investigative hold" ? "text-[#A55F17]" : consequence === "Supported close" ? "text-[#3F6B4E]" : "text-[#656BA8]"}`}>{consequence}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-2 rounded-[7px] border border-[#E8CFC0] bg-[#FFF9F5] px-3 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div>
            <p className="text-[10px] font-semibold text-[#A55F17]">Why the hold remains</p>
            <p className="mt-1 text-[11px] leading-5 text-[#805D44]">$4,200 is approved but not tied to a verified payout, while $2,100 remains unsupported by complete records. The $6,300 open position stays inside the $42,800 baseline until those paths are established.</p>
          </div>
          <div className="shrink-0 text-left sm:text-right"><p className="text-[10px] text-[#A07B62]">Open position</p><p className="mt-0.5 text-[17px] font-semibold tracking-tight text-[#944A4A]">$6,300</p></div>
        </div>
      </div>
    </section>
  );
}

const financialPositionTimeline = [
  { step: "01", title: "The provider reports a recovery", description: "The review begins with the provider-reported $42,800 recovery for Case 1842. It is a claim entering the close process, not yet verified cash.", evidence: "Provider report · Case 1842 · Q1 2026", effect: "$42,800 is held as the baseline under review." },
  { step: "02", title: "The operating event is connected", description: "Margin connects the claim to the underlying operational event, account, marketplace, entity, and period so the reported amount has a defined boundary.", evidence: "Operational event · Amazon US · Avenrow Commerce Group", effect: "The review tests one bounded position instead of treating the claim as a free-floating total." },
  { step: "03", title: "Amazon’s decision is separated from cash", description: "The Amazon case and reimbursement decision show what was accepted or processed. That decision is evidence of an outcome, but it does not by itself prove that money reached the account.", evidence: "Amazon case · Reimbursement decision · Settlement period", effect: "Approval can support a follow-through, but it cannot be counted as paid until the cash path agrees." },
  { step: "04", title: "Settlement and payout are traced", description: "The available settlement and payout records are compared with the case and the ledger. This is where the reported amount separates into a supported paid leg and unresolved payment paths.", evidence: "Settlement batch · Payout record · Bank / cash trace", effect: "$31,400 is supported as paid and reconciled; $4,200 remains unverified." },
  { step: "05", title: "Offsets and later movements are applied", description: "Subsequent settlement or account movements are checked so an earlier recovery is not carried forward after a reversal, clawback, or offset reduces it.", evidence: "Reversal check · Subsequent movement · Settlement adjustment", effect: "$3,600 is recorded as reversed or offset rather than preserved as supported recovery." },
  { step: "06", title: "Missing evidence stays visible", description: "Where the available records do not include the payout or line-level detail required to finish the chain, the gap remains explicit instead of being absorbed into a clean total.", evidence: "Missing payout detail · Incomplete line evidence", effect: "$2,100 remains incomplete and inside the open position." },
  { step: "07", title: "No-action lines are closed with rationale", description: "The remaining $1,500 is examined against the available inbound, receiving, settlement, reimbursement, and ledger records. No defensible recovery or dispute action is established for those lines.", evidence: "Cross-record and period audit · Claim disposition", effect: "$1,500 is closed as no action justified—not treated as a missing-evidence hold." },
  { step: "08", title: "The financial position is established", description: "The states are carried forward separately so ownership can be assigned without overstating the provider’s report. The open items remain visible inside the original baseline.", evidence: "Position register · Evidence boundary · Close treatment", effect: "$6,300 remains open within $42,800: $4,200 unverified plus $2,100 incomplete." },
];

function FinancialPositionTimeline({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="border-b border-[#E7EEF2] bg-[#FBFCFD] px-5 py-5 sm:px-6">
        <p className="text-[10px] font-semibold text-[#7C8991]">Financial timeline</p>
        <h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#18191A]">How the financial position formed</h2>
        <p className="mt-2 max-w-[820px] text-[11px] leading-5 text-[#6D797F]">Follow the chain from the provider’s report to the position Margin can carry forward. Each step states what was examined and what changed in the financial treatment.</p>
      </div>
      <ol className="relative space-y-0 px-5 py-5 sm:px-6">
        <div className="absolute bottom-8 left-[38px] top-8 w-px bg-[#C9D6DE] sm:left-[42px]" aria-hidden="true" />
        {financialPositionTimeline.map((item, index) => (
          <motion.li key={item.step} initial={reducedMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.32, delay: reducedMotion ? 0 : index * 0.035 }} className="relative flex gap-3 pb-4 last:pb-0 sm:gap-4">
            <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B9D2E5] bg-white text-[9px] font-semibold text-[#315F89] sm:h-7 sm:w-7">{item.step}</div>
            <details className="min-w-0 flex-1 rounded-[7px] border border-[#EDF1F3] bg-[#FCFDFE] px-3 py-3 sm:px-4">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden"><div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1"><h3 className="text-[11px] font-semibold tracking-tight text-[#36404A]">{item.title}</h3><p className="text-[10px] font-medium leading-4 text-[#4C5961]">{item.effect}</p></div></summary>
              <div className="mt-2 border-t border-[#EDF1F3] pt-2"><p className="text-[11px] leading-5 text-[#59676F]">{item.description}</p><p className="mt-2 text-[10px] leading-4 text-[#8A969D]"><span className="font-semibold text-[#6D797F]">Evidence checked:</span> {item.evidence}</p></div>
            </details>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const positionStatements = [
  ["The reported recovery is tested before it becomes a financial position.", "The provider-reported $42,800 should not be treated as fully recovered."],
  ["$31,400 is supported as paid and reconciled.", "Payout, settlement, and ledger treatment agree for this supported portion."],
  ["$3,600 was later offset.", "Subsequent movement reduces the amount that can remain in the supported position."],
  ["$4,200 was approved, but payment is not yet verified.", "The approval is visible; the payout and cash path remain open."],
  ["$2,100 remains incomplete because required evidence is missing.", "The missing settlement or line detail prevents a complete conclusion."],
  ["$1,500 does not currently support further action.", "Available records were examined and no defensible recovery or dispute action was established."],
  ["The open position is $6,300.", "$4,200 payment not verified plus $2,100 incomplete evidence, included within the $42,800 baseline."],
];

function PositionEstablishedOverview({ reducedMotion }: { reducedMotion: boolean }) {
  void reducedMotion;
  return (
    <section className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="border-y border-[#AABBC5] bg-white">
        <table className="w-full border-collapse text-left" aria-label="Financial position summary">
          <thead className="hidden bg-[#F7F9FA] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#7C8991] sm:table-header-group"><tr><th scope="col" className="px-4 py-2.5">Financial state</th><th scope="col" className="px-4 py-2.5 text-right">Amount</th><th scope="col" className="hidden px-4 py-2.5 sm:table-cell">Status</th></tr></thead>
          <tbody className="block sm:table-row-group">
            <tr className="block border-t border-[#DCE5EA] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-semibold text-[#36404A] sm:table-cell sm:py-3">Provider-reported baseline</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[15px] font-semibold tabular-nums text-[#315F89] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>$42,800</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] text-[#66737F] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>Provider-reported baseline</td></tr>
            <tr className="block border-t border-[#EDF1F3] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-medium text-[#36404A] sm:table-cell sm:py-3">Supported paid</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[14px] font-semibold tabular-nums text-[#3F6B4E] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>$31,400</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] text-[#66737F] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>Reconciled</td></tr>
            <tr className="block border-t border-[#C8D4DA] bg-[#FBFCFD] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-semibold text-[#944A4A] sm:table-cell sm:py-3">{openPositionState.label}</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[14px] font-semibold tabular-nums text-[#944A4A] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>{openPositionState.amount}</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] font-medium text-[#944A4A] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>Within baseline</td></tr>
            <tr className="block border-t border-[#EDF1F3] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-medium text-[#36404A] sm:table-cell sm:py-3">Offset or correction</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[12px] font-semibold tabular-nums text-[#36404A] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>$3,600</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] text-[#66737F] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>{positionStates[2].label}</td></tr>
            <tr className="block border-t border-[#EDF1F3] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-medium text-[#36404A] sm:table-cell sm:py-3">Incomplete evidence</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[12px] font-semibold tabular-nums text-[#36404A] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>$2,100</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] text-[#66737F] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>{positionStates[3].label}</td></tr>
            <tr className="block border-t border-[#EDF1F3] sm:table-row"><th scope="row" className="block px-4 pb-1 pt-3 text-[11px] font-medium text-[#36404A] sm:table-cell sm:py-3">No action justified</th><td className="flex items-baseline justify-between gap-3 px-4 py-1 text-right text-[12px] font-semibold tabular-nums text-[#36404A] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>$1,500</td><td className="flex items-baseline justify-between gap-3 px-4 pb-3 pt-1 text-[10px] text-[#66737F] sm:table-cell sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Status</span>{positionStates[4].label}</td></tr>
          </tbody>
        </table>
        <div className="border-t border-[#DCE5EA] bg-[#FFFDFC] px-4 py-3"><p className="text-[11px] font-semibold leading-5 text-[#874A4A]">$6,300 is the open position within the $42,800 baseline—not an additional amount.</p><p className="mt-1 text-[10px] leading-4 text-[#905F5F]">$4,200 payment not verified + $2,100 incomplete evidence = $6,300. Included within the $42,800 baseline, not added to it.</p><p className="mt-2 border-t border-[#E7ECEF] pt-2 text-[10px] leading-4 text-[#66737F]">{openPositionState.note} · {openPositionState.evidence}</p></div>
        <p className="border-t border-[#E7EEF2] px-4 py-3 text-[11px] leading-5 text-[#77797A]">The conclusion is stated directly so it can be carried into finance, leadership, operations, or a provider conversation.</p>
      </div>
      <aside className="border-y border-[#AABBC5] bg-white px-4 py-4 sm:px-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#DCE5EA] pb-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7C8991]">Position status</p><p className="mt-1 text-[12px] font-semibold tracking-tight text-[#3F4F5A]">Supported with unresolved items</p></div><span className="text-right text-[9px] font-semibold text-[#97662F]">No score assigned</span></div>
        <p className="border-b border-[#EEEEEE] py-3 text-[10px] leading-4 text-[#6D797F]">The position is carried forward with its limits visible.</p>
        <dl className="divide-y divide-[#ECEEEF]">{[["Evidence completeness", "Partial"], ["Further action", "Justified for defined items"], ["Closure", "Not complete"], ["Review state", "Ready for ownership"]].map(([label, value]) => <div key={label} className="flex items-start justify-between gap-3 py-2"><dt className="text-[10px] text-[#77797A]">{label}</dt><dd className="max-w-[150px] text-right text-[10px] font-semibold text-[#3F4F5A]">{value}</dd></div>)}</dl>
        <div className="mt-2 border-t border-[#DCE5EA] pt-3"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7C8991]">Decision-ready summary</p><p className="mt-1 text-[12px] font-semibold text-[#18191A]">5 outcomes linked</p><p className="mt-1 text-[10px] text-[#969797]">A concise position that can move into the next conversation.</p>{[["Supported and reconciled", "$31,400"], ["Requires verification", "$4,200"], ["Offset or correction required", "$3,600"], ["Incomplete evidence", "$2,100"], ["No action justified", "$1,500"]].map(([label, amount]) => <div key={label} className="flex items-center justify-between gap-2 border-t border-[#F0F2F3] py-1.5 text-[10px]"><span className="text-[#77797A]">{label}</span><span className="font-semibold tabular-nums text-[#36404A]">{amount}</span></div>)}</div>
      </aside>
    </section>
  );
}

function PositionStatementPanel({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#C8D8E0] bg-white">
      <header className="border-b border-[#E7EEF2] bg-[#F7FAFC] px-5 py-4 sm:px-6"><div className="flex flex-wrap items-center gap-2"><span className="text-[10px] font-semibold text-[#7C8991]">Plain-language position</span><span className="rounded-full bg-[#F0F4FF] px-2 py-0.5 text-[9px] font-semibold text-[#515AA7]">Decision-ready</span></div><h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#18191A]">Position statement</h2><p className="mt-1 text-[11px] font-semibold leading-5 text-[#36404A]">The position is written in sequence so the limits remain visible.</p></header>
      <div className="divide-y divide-[#EDF1F3] px-5 sm:px-6">{positionStatements.map(([statement, explanation], index) => <motion.div key={statement} initial={reducedMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24, delay: reducedMotion ? 0 : index * 0.025 }} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.7fr)] sm:gap-5"><p className="text-[11px] font-semibold leading-5 tracking-tight text-[#36404A]">{statement}</p><p className="text-[10px] leading-5 text-[#6D797F]">{explanation}</p></motion.div>)}</div>
    </section>
  );
}

function FinancialAnalysisSection() {
  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF]">
      <div className="border-b border-[#E1E2F2] px-5 py-4 sm:px-6"><p className="text-[10px] font-semibold text-[#656BA8]">Financial Analysis</p><h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#424A92]">Financial analysis</h2><p className="mt-1 text-[10px] leading-5 text-[#777A9B]">The position is deconstructed paragraph by paragraph so each conclusion remains connected to the evidence boundary that produced it.</p></div>
      <div className="grid gap-px bg-[#E1E2F2] sm:grid-cols-3">
        <div className="bg-white px-4 py-4"><p className="text-[10px] font-semibold text-[#4C548F]">Supported</p><p className="mt-1 text-[20px] font-semibold text-[#3F6B4E]">$31,400</p><p className="mt-1 text-[10px] leading-4 text-[#4C548F]">Payout, settlement and ledger treatment agree.</p></div>
        <div className="bg-white px-4 py-4"><p className="text-[10px] font-semibold text-[#4C548F]">Open</p><p className="mt-1 text-[20px] font-semibold text-[#944A4A]">$6,300</p><p className="mt-1 text-[10px] leading-4 text-[#4C548F]">$4,200 payment not verified + $2,100 incomplete evidence.</p></div>
        <div className="bg-white px-4 py-4"><p className="text-[10px] font-semibold text-[#4C548F]">Action boundary</p><p className="mt-1 text-[12px] font-semibold text-[#515AA7]">Defined items justify follow-through.</p><p className="mt-1 text-[10px] leading-4 text-[#4C548F]">The full provider-reported baseline does not.</p></div>
      </div>
      <details className="border-t border-[#E1E2F2] bg-white px-5 py-3 sm:px-6"><summary className="cursor-pointer text-[11px] font-semibold text-[#424A92]">Analysis detail</summary><div className="space-y-3 pt-3 text-[11px] leading-5 text-[#4C548F]"><p>Margin starts with the provider-reported recovery, then separates what the connected records can actually carry into the financial position.</p><p>The supported paid amount is <strong>$31,400</strong>. The remaining <strong>$6,300</strong> stays visible as an unresolved position rather than being presented as recovered cash.</p><p>The <strong>$3,600</strong> offset, <strong>$2,100</strong> incomplete evidence boundary, and <strong>$4,200</strong> payment-verification gap each retain their own consequence for the next decision.</p></div></details>
    </section>
  );
}

function EstablishedPositionSection() {
  return (
    <section className="mt-5 rounded-[8px] border border-[#DCE8EE] bg-white px-5 py-5 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] font-semibold text-[#7C8991]">Financial position established</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#18191A]">The conclusion can move into the next conversation.</h2></div><span aria-disabled="true" title="Not available in this preview" className="cursor-not-allowed border border-[#DCE5EA] px-3 py-2 text-[10px] font-semibold text-[#7C8991]">Ask Margin</span></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3"><div><p className="text-[10px] text-[#9AA7B0]">Supported paid</p><p className="mt-1 text-[15px] font-semibold text-[#3F6B4E]">$31,400</p><p className="mt-1 text-[10px] leading-4 text-[#6D797F]">Payout, settlement, and ledger treatment agree.</p></div><div><p className="text-[10px] text-[#9AA7B0]">Open position</p><p className="mt-1 text-[15px] font-semibold text-[#944A4A]">$6,300</p><p className="mt-1 text-[10px] leading-4 text-[#6D797F]">$4,200 payment not verified plus $2,100 incomplete evidence.</p></div><div><p className="text-[10px] text-[#9AA7B0]">Action boundary</p><p className="mt-1 text-[12px] font-semibold text-[#515AA7]">Defined items justify follow-through</p><p className="mt-1 text-[10px] leading-4 text-[#6D797F]">The full provider-reported baseline does not.</p></div></div>
      <div className="mt-5 border-t border-[#EEEEEE] pt-4"><p className="text-[10px] font-semibold text-[#7C8991]">What this means</p><p className="mt-2 text-[12px] leading-5 text-[#59676F]">The reported recovery cannot be carried forward as one clean recovered amount. The supported, unresolved, offset, incomplete, and closed states must remain separate for the next action.</p><p className="mt-2 text-[12px] leading-5 text-[#59676F]">Margin has established the position. The next step is to assign ownership to the defined unresolved items.</p><p className="mt-2 text-[11px] leading-5 text-[#7C8991]">The conclusion is written so the next decision does not require another dashboard.</p></div>
    </section>
  );
}

function Breakdown({ visibleCount, reducedMotion, onDrillDown }: { visibleCount: number; reducedMotion: boolean; onDrillDown?: (id: DrillDownId) => void }) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
        <div>
            <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence classification detail</h2>
          <p className="mt-1 text-[11px] text-[#969797]">States are classified independently instead of rolled into one outcome.</p>
        </div>
        <span className="text-[11px] font-medium text-[#9AA7B0]">{visibleCount} of {positionStates.length} states linked</span><div className="h-px flex-1 bg-[#DCE8EE]" />
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6">
        {positionStates.map((state, index) => <StateCard key={state.label} state={state} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} onDrillDown={index === 1 ? () => onDrillDown?.("unverified-cash") : index === 2 ? () => onDrillDown?.("reversal-offset") : index === 3 ? () => onDrillDown?.("incomplete-evidence") : index === 4 ? () => onDrillDown?.("no-action") : undefined} />)}
      </div>
    </section>
  );
}

function Explanation({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF0FF] text-[#5A61B9]"><Info className="h-4 w-4" strokeWidth={1.8} /></div>
            <div>
              <p className="text-[11px] text-[#656BA8]">Focused assessment</p>
              <p className="mt-2 text-[14px] font-semibold leading-5 tracking-tight text-[#424A92]">Approved does not mean paid. Paid does not mean reconciled.</p>
              <p className="mt-2 text-[11px] leading-5 text-[#777A9B]">Each state carries a different operational consequence, so the reported total is reduced to what the evidence can support.</p>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function Summary({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#E5CACA] bg-[#FFF9F9] px-5 py-5 sm:px-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A45757]" strokeWidth={1.8} />
            <div>
              <p className="text-[11px] text-[#905F5F]">What the evidence permits</p>
              <p className="mt-1 text-[13px] font-semibold tracking-tight text-[#874A4A]">The apparent recovery is not one clean outcome.</p>
              <p className="mt-2 text-[11px] leading-5 text-[#905F5F]">Margin makes the position smaller where the records require it, rather than overstating recoverable value.</p>
            </div>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function ClassificationControl({ committed, controllerNote }: { committed: boolean; controllerNote: string }) {
  const rows = [
    ["Classification status", committed ? "Position classified" : "In progress"],
    ["Evidence basis", "Connected evidence chain"],
    ["Reported baseline", "$42,800"],
    ["Action boundary", "Not yet approved"],
    ["Open-position treatment", "$4,200 + $2,100 = $6,300 within baseline"],
  ];

  return (
    <aside className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
      <div className="mb-3 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
        <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Classification control</h2>
        <span className="rounded-full bg-[#F0F4FF] px-2.5 py-1 text-[10px] font-semibold text-[#515AA7]">Evidence-led</span>
      </div>
      <div>
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] py-3 last:border-0">
            <span className="text-[11px] text-[#77797A]">{label}</span>
            <span className="max-w-[150px] text-right text-[11px] font-semibold tracking-tight text-[#3F4F5A]">{value}</span>
          </div>
        ))}
      </div>
      {controllerNote.trim() ? <div className="mt-2 border-t border-[#DCE5EA] pt-3" role="note"><p className="text-[10px] font-semibold text-[#7C8991]">Controller note</p><p className="mt-1 whitespace-pre-wrap text-[11px] leading-5 text-[#4F5C63]">{controllerNote}</p></div> : null}
    </aside>
  );
}

function ClassificationRegister({ visibleCount, onClassifyNext, openRow, onToggleRow }: { visibleCount: number; onClassifyNext: () => void; openRow: number | null; onToggleRow: (index: number | null) => void }) {
  const rows = [
    ["Paid and reconciled", "$31,400", "Payout + ledger", "Supported and closed financially", "Durable record"],
    ["Approved, not verified", "$4,200", "Approval record", "May be payable, payment unverified", "Verification"],
    ["Reversed or offset", "$3,600", "Later movement", "Original support reduced", "Ledger correction"],
    ["Incomplete evidence", "$2,100", "Missing records", "No conclusion yet", "Evidence request"],
    ["No action justified", "$1,500", "No supported action", "Close with rationale", "Durable record"],
  ];

  return (
    <section className="mt-5 overflow-hidden border-y border-[#AABBC5] bg-white">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AABBC5] px-4 py-4 sm:px-5">
        <div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence-state register</h2><p className="mt-1 text-[11px] text-[#66737F]">Each state carries its own evidence basis and next state.</p></div>
        <div className="flex items-center gap-3"><span className="text-[10px] font-medium tabular-nums text-[#66737F]">{Math.min(visibleCount, rows.length)} of {rows.length} states linked</span>{visibleCount < rows.length ? <button type="button" data-demo-target="classification-state-next" onClick={onClassifyNext} className="inline-flex min-h-9 items-center gap-1.5 border border-[#C8D4DA] bg-white px-3 py-1.5 text-[10px] font-semibold text-[#315F89] transition hover:bg-[#F7FAFC]"><MousePointer2 className="h-3.5 w-3.5" />Classify next state</button> : null}</div>
      </header>
      <div className="max-w-full overflow-x-auto" aria-label="Evidence-state register table; scroll horizontally to view all columns">
        <table className="w-full border-collapse text-left">
          <thead className="hidden bg-[#F7F9FA] text-[9px] font-semibold uppercase tracking-[0.06em] text-[#7C8991] sm:table-header-group"><tr><th scope="col" className="px-4 py-2.5">State</th><th scope="col" className="px-3 py-2.5 text-right">Amount</th><th scope="col" className="px-3 py-2.5">Evidence basis</th><th scope="col" className="px-3 py-2.5">Financial meaning</th><th scope="col" className="px-4 py-2.5">Next state</th></tr></thead>
          <tbody className="block sm:table-row-group">
            {rows.slice(0, Math.min(visibleCount, rows.length)).map(([state, amount, basis, meaning, next], index) => {
              const styles = toneStyles[positionStates[index].tone];
              const drillDownId: DrillDownId | null = index === 1 ? "unverified-cash" : index === 2 ? "reversal-offset" : index === 3 ? "incomplete-evidence" : index === 4 ? "no-action" : null;
              const isOpen = openRow === index;
              return <Fragment key={state}>
                <tr className="block border-b border-[#DCE5EA] sm:table-row">
                  <th scope="row" className="block px-4 py-3 text-left sm:table-cell sm:w-[22%] sm:align-top">
                    <button type="button" aria-expanded={isOpen} aria-controls={`classification-detail-${index}`} onClick={() => onToggleRow(isOpen ? null : index)} className="flex min-h-8 w-full items-center justify-between gap-3 text-left text-[11px] font-semibold text-[#36404A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315F89]">
                      <span className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: styles.amount }} />{state}</span><span className="shrink-0 text-[#7C8991]" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </th>
                  <td data-label="Amount" className="flex items-baseline justify-between gap-4 px-4 pb-2 text-right text-[12px] font-semibold tabular-nums sm:table-cell sm:w-[12%] sm:px-3 sm:py-3" style={{ color: styles.amount }}><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Amount</span>{amount}</td>
                  <td data-label="Evidence basis" className="flex items-start justify-between gap-4 px-4 py-1.5 text-[10px] leading-4 text-[#58656D] sm:table-cell sm:w-[18%] sm:px-3 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Evidence basis</span><span className="text-right sm:text-left">{basis}</span></td>
                  <td data-label="Financial meaning" className="flex items-start justify-between gap-4 px-4 py-1.5 text-[10px] leading-4 text-[#666869] sm:table-cell sm:w-[27%] sm:px-3 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Financial meaning</span><span className="text-right sm:text-left">{meaning}</span></td>
                  <td data-label="Next state" className="flex items-start justify-between gap-4 px-4 pb-3 pt-1.5 text-[10px] font-semibold leading-4 text-[#515AA7] sm:table-cell sm:w-[21%] sm:px-4 sm:py-3"><span className="text-[9px] font-medium uppercase tracking-wide text-[#7C8991] sm:hidden">Next state</span><span className="text-right sm:text-left">{next}</span></td>
                </tr>
                {isOpen ? <tr id={`classification-detail-${index}`} className="block border-b border-[#C8D4DA] bg-[#FBFCFD] sm:table-row"><td colSpan={5} className="block px-4 py-4 sm:table-cell sm:px-5">
                  <p className="text-[10px] leading-4 text-[#66737F]">{index === 0 ? "The classified states become the durable register." : `Next state follows ${rows[index - 1][0]} · ${rows[index - 1][4]}.`}</p>
                  <p className="mt-2 text-[10px] leading-4 text-[#58656D]">{positionStates[index].note}</p>
                  <p className="mt-1 text-[10px] leading-4 text-[#7C8991]">Evidence basis: {positionStates[index].evidence}</p>
                  {drillDownId ? <DrillDownPane drillDown={drillDowns[drillDownId]} onClose={() => onToggleRow(null)} /> : null}
                </td></tr> : null}
              </Fragment>;
            })}
          </tbody>
        </table>
        {visibleCount < rows.length ? <div className="border-t border-[#EDF1F3] px-4 py-3 text-[10px] text-[#7C8991]">Additional states are revealed in sequence.</div> : null}
      </div>
    </section>
  );
}

function EmbeddedClassificationWorkspace({ reducedMotion }: { reducedMotion: boolean }) {
  const flow = useDemoFlow();
  const [localCommitted, setLocalCommitted] = useState(false);
  const [localControllerNote, setLocalControllerNote] = useState("");
  const committed = flow.isManaged ? flow.classifications.committed : localCommitted;
  const controllerNote = flow.isManaged ? flow.classifications.controllerNote : localControllerNote;
  const [visibleCount, setVisibleCount] = useState(1);
  const effectiveVisibleCount = committed ? positionStates.length : visibleCount;
  const [selectedDrillDown, setSelectedDrillDown] = useState<DrillDownId | null>(null);
  const [openRegisterRow, setOpenRegisterRow] = useState<number | null>(null);
  const [commitModalOpen, setCommitModalOpen] = useState(false);

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Financial states</h1>
                <p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p>
                <p className="mt-1 text-[10px] tracking-tight text-[#77797A]">{flow.caseFile.entity} · {flow.caseFile.marketplace} · Q1 2026 · Case {flow.caseFile.providerCaseId}</p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <span className="rounded-full bg-[#F0F4FF] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#515AA7]">{committed ? "Position classified" : "Classification in progress"}</span>
                <span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported recovery: $42,800</span>
              </div>
            </div>
          </header>

          <p className="mt-3 max-w-[900px] text-[11px] leading-5 text-[#77797A]">Margin-established position: each amount is classified by evidence state before any action is recommended.</p>
          <PositionEstablishedOverview reducedMotion={reducedMotion} />

          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
            <ClassificationRegister visibleCount={effectiveVisibleCount} onClassifyNext={() => setVisibleCount((count) => Math.min(count + 1, positionStates.length))} openRow={openRegisterRow} onToggleRow={setOpenRegisterRow} />
            <div className="space-y-4 lg:sticky lg:top-4">
              <ClassificationControl committed={committed} controllerNote={controllerNote} />
              <section className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-4 py-4"><div className="flex items-start gap-2.5"><Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5A61B9]" strokeWidth={1.8} /><div><h2 className="text-[12px] font-semibold tracking-tight text-[#424A92]">Position note</h2><p className="mt-1 text-[11px] font-semibold leading-5 tracking-tight text-[#424A92]">Approved does not mean paid. Paid does not mean reconciled.</p><p className="mt-1 text-[10px] leading-4 text-[#777A9B]">Margin preserves each state so the next action can be assigned without overstating the reported recovery.</p></div></div></section>
            </div>
          </div>

          <PositionStatementPanel reducedMotion={reducedMotion} />
          <details className="mt-4 rounded-[8px] border border-[#DCE8EE] bg-white px-4 py-3 sm:px-5"><summary className="cursor-pointer text-[11px] font-semibold text-[#36404A]">Established position detail</summary><div className="pt-3"><EstablishedPositionSection /></div></details>
          <ForensicEvidenceTrail compact />
          <FinancialPositionTimeline reducedMotion={reducedMotion} />
          <FinancialAnalysisSection />

          <details className="mt-5 rounded-[8px] border border-[#DCE8EE] bg-white px-4 py-3 sm:px-5"><summary className="cursor-pointer text-[11px] font-semibold text-[#36404A]">Evidence classification detail</summary><div className="mt-3 overflow-hidden rounded-[8px] border border-[#DCE8EE]">
            <div className="px-4 pb-3 pt-4 sm:px-5"><div className="mb-3 flex items-center gap-2"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence classification detail</h2><p className="mt-1 text-[11px] text-[#969797]">States remain visible independently instead of being rolled into one outcome.</p></div><span className="text-[11px] font-medium text-[#9AA7B0]">{effectiveVisibleCount} of 5 states linked</span><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
            <div className="relative pb-2">{positionStates.slice(0, 5).map((state, index) => <StateCard key={state.label} state={state} index={index} visibleCount={effectiveVisibleCount} reducedMotion={reducedMotion} onDrillDown={index === 1 ? () => setSelectedDrillDown("unverified-cash") : index === 2 ? () => setSelectedDrillDown("reversal-offset") : index === 3 ? () => setSelectedDrillDown("incomplete-evidence") : index === 4 ? () => setSelectedDrillDown("no-action") : undefined} />)}</div>
            <div className="mb-4 rounded-[8px] border border-[#E5CACA] bg-[#FFF9F9] px-4 py-3"><div className="flex items-center justify-between gap-3"><span className="text-[12px] font-semibold tracking-tight text-[#874A4A]">Open position requiring further evidence</span><span className="text-[17px] font-semibold tracking-tight text-[#944A4A]">$6,300</span></div><p className="mt-1 text-[10px] leading-4 text-[#905F5F]">$4,200 payment not verified + $2,100 incomplete evidence. Included within the $42,800 baseline; do not add it again.</p></div>
            </div>
          </div></details>

          <AnimatePresence mode="wait">{selectedDrillDown ? <DrillDownPane drillDown={drillDowns[selectedDrillDown]} onClose={() => setSelectedDrillDown(null)} /> : null}</AnimatePresence>

          <div className="sticky bottom-0 z-40 mt-5 border-t border-[#D4DDE3] bg-white/95 px-3 py-3 shadow-[0_-8px_24px_rgba(24,32,38,0.08)] backdrop-blur sm:px-5"><div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-semibold text-[#7C8991]">{committed ? "Position established" : "Classification in progress"}</p><p className="mt-0.5 text-[11px] text-[#4D4F5A]">{committed ? "Next: assign ownership to the defined unresolved items." : "The reported number is now separated into financial states."}</p></div><SceneCursorTarget scene={4} targetId="classification-commit" label="Commit classified position & lock register" completeLabel="Position classification committed" isComplete={committed} onBeforeCommit={() => { if (committed) return false; setCommitModalOpen(true); return false; }} /></div></div>
        </div>
      </div>
      {commitModalOpen ? <CommitClassificationModal onCancel={() => setCommitModalOpen(false)} onConfirm={(note) => { setCommitModalOpen(false); setLocalCommitted(true); setLocalControllerNote(note); flow.commitScene(4, note); }} /> : null}
    </main>
  );
}

export default function DemoSceneFour({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [visibleCount, setVisibleCount] = useState(embedded ? 0 : reducedMotion ? positionStates.length : 0);
  const [localCommitted, setLocalCommitted] = useState(false);
  const [localControllerNote, setLocalControllerNote] = useState("");
  const committed = flow.isManaged ? flow.classifications.committed : localCommitted;
  const controllerNote = flow.isManaged ? flow.classifications.controllerNote : localControllerNote;
  const [selectedDrillDown, setSelectedDrillDown] = useState<DrillDownId | null>(null);
  const [openRegisterRow, setOpenRegisterRow] = useState<number | null>(null);
  const [commitModalOpen, setCommitModalOpen] = useState(false);

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) {
      setVisibleCount(positionStates.length);
      return;
    }

    setVisibleCount(0);
    const timers = positionStates.map((_, index) => window.setTimeout(() => setVisibleCount(index + 1), 650 + index * 680));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const effectiveVisibleCount = committed ? positionStates.length : visibleCount;

  if (embedded) return <EmbeddedClassificationWorkspace reducedMotion={reducedMotion} />;

  return (
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={4} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <PositionHeader committed={committed} reducedMotion={reducedMotion} title={flow.caseFile.title} />
            <p className="mt-3 max-w-[900px] text-[11px] leading-5 text-[#77797A]">Margin-established position: each amount is classified by evidence state before any action is recommended.</p>
            <PositionEstablishedOverview reducedMotion={reducedMotion} />
            <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
              <ClassificationRegister visibleCount={effectiveVisibleCount} onClassifyNext={() => setVisibleCount((count) => Math.min(count + 1, positionStates.length))} openRow={openRegisterRow} onToggleRow={setOpenRegisterRow} />
              <div className="space-y-4 lg:sticky lg:top-4"><ClassificationControl committed={committed} controllerNote={controllerNote} /><section className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-4 py-4"><div className="flex items-start gap-2.5"><Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5A61B9]" strokeWidth={1.8} /><div><h2 className="text-[12px] font-semibold tracking-tight text-[#424A92]">Position note</h2><p className="mt-1 text-[11px] font-semibold leading-5 tracking-tight text-[#424A92]">Approved does not mean paid. Paid does not mean reconciled.</p><p className="mt-1 text-[10px] leading-4 text-[#777A9B]">Margin preserves each state so the next action can be assigned without overstating the reported recovery.</p></div></div></section></div>
            </div>
            <PositionStatementPanel reducedMotion={reducedMotion} />
            <details className="mt-4 rounded-[8px] border border-[#DCE8EE] bg-white px-4 py-3 sm:px-5"><summary className="cursor-pointer text-[11px] font-semibold text-[#36404A]">Established position detail</summary><div className="pt-3"><EstablishedPositionSection /></div></details>
            <ForensicEvidenceTrail />
            <FinancialPositionTimeline reducedMotion={reducedMotion} />
            <FinancialAnalysisSection />
            <details className="mt-5 rounded-[8px] border border-[#DCE8EE] bg-white px-4 py-3 sm:px-5">
              <summary className="cursor-pointer text-[11px] font-semibold text-[#36404A]">Evidence classification detail</summary>
              <div className="mt-3 overflow-hidden rounded-[8px] border border-[#DCE8EE]">
                <div className="px-4 pb-3 pt-4 sm:px-5">
                  <div className="mb-3 flex items-center gap-2"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence classification detail</h2><p className="mt-1 text-[11px] text-[#969797]">States remain visible independently instead of being rolled into one outcome.</p></div><span className="text-[11px] font-medium text-[#9AA7B0]">{effectiveVisibleCount} of 5 states linked</span><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
                  <div className="relative pb-2">{positionStates.slice(0, 5).map((state, index) => <StateCard key={state.label} state={state} index={index} visibleCount={effectiveVisibleCount} reducedMotion={reducedMotion} onDrillDown={index === 1 ? () => setSelectedDrillDown("unverified-cash") : index === 2 ? () => setSelectedDrillDown("reversal-offset") : index === 3 ? () => setSelectedDrillDown("incomplete-evidence") : index === 4 ? () => setSelectedDrillDown("no-action") : undefined} />)}</div>
                  <div className="mb-4 rounded-[8px] border border-[#E5CACA] bg-[#FFF9F9] px-4 py-3"><div className="flex items-center justify-between gap-3"><span className="text-[12px] font-semibold tracking-tight text-[#874A4A]">Open position requiring further evidence</span><span className="text-[17px] font-semibold tracking-tight text-[#944A4A]">$6,300</span></div><p className="mt-1 text-[10px] leading-4 text-[#905F5F]">$4,200 payment not verified + $2,100 incomplete evidence. Included within the $42,800 baseline; do not add it again.</p></div>
                </div>
              </div>
            </details>
            <AnimatePresence mode="wait">{selectedDrillDown ? <DrillDownPane drillDown={drillDowns[selectedDrillDown]} onClose={() => setSelectedDrillDown(null)} /> : null}</AnimatePresence>
            <div className="sticky bottom-0 z-40 mt-5 border-t border-[#D4DDE3] bg-white/95 px-3 py-3 shadow-[0_-8px_24px_rgba(24,32,38,0.08)] backdrop-blur sm:px-5"><div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-semibold text-[#7C8991]">{committed ? "Position established" : "Classification in progress"}</p><p className="mt-0.5 text-[11px] text-[#4D4F5A]">{committed ? "Next: assign ownership to the defined unresolved items." : "The reported number is now separated into financial states."}</p></div><SceneCursorTarget scene={4} targetId="classification-commit" label="Commit classified position & lock register" completeLabel="Position classification committed" isComplete={committed} onBeforeCommit={() => { if (committed) return false; setCommitModalOpen(true); return false; }} /></div></div>
            <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">Calibrated certainty means the number can become smaller.</p>
          </div>
        </div>
        {commitModalOpen ? <CommitClassificationModal onCancel={() => setCommitModalOpen(false)} onConfirm={(note) => { setCommitModalOpen(false); setLocalCommitted(true); setLocalControllerNote(note); flow.commitScene(4, note); }} /> : null}
      </section>
    </main>
  );
}
