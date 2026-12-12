import { BookOpen, Check, Mail, MousePointer2, Search, Store } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { DEMO_AUTO_PLAYBACK_ENABLED, SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { EvidenceReviewOnly } from "@/pages/EvidenceRequired";
import { FinancialResolutionWorkflow } from "./Routine";

const scopeRows = [
  ["Legal entity & account", "Avenrow Commerce Group (US operating entity) · Seller Account A"],
  ["Marketplace", "Amazon US"],
  ["Claim anchor", "Provider Case 1842 (Atom Squares) · ASIN B0MARGIN42"],
  ["Accounting window", "Q1 2026 · January 1–March 31, 2026"],
  ["Execution posture", "Strict read-only · zero writes or mutations"],
] as const;

const exclusions = [
  "Non-US marketplaces",
  "Adjacent Q4 / Q2 settlement batches",
  "Other ASINs",
  "Unsubstantiated provider fee assumptions",
];

const evidenceStreams = [
  ["Provider Recovery Statement", "Case 1842 · $42,800", true],
  ["Seller Central Reimbursement Log", "Q1 2026", true],
  ["Inventory & Fee Adjustment Ledger", "ASIN B0MARGIN42", true],
  ["Bank Cash Receipt & Clearing Trace", "Cash realization path", true],
  ["Post-Event Reversal & Clawback Window", "Subsequent exposure", true],
  ["Settlement Batch Payout Detail", "1 settlement period", false],
] as const;

type ScenePhase = "scope" | "evidence-hover" | "evidence-click" | "evidence-review" | "button-hover" | "button-click" | "examining";

const cursorPositions: Record<ScenePhase, { left: string; top: string }> = {
  scope: { left: "16%", top: "75%" },
  "evidence-hover": { left: "52%", top: "43%" },
  "evidence-click": { left: "52%", top: "43%" },
  "evidence-review": { left: "52%", top: "78%" },
  "button-hover": { left: "51%", top: "83%" },
  "button-click": { left: "51%", top: "83%" },
  examining: { left: "110%", top: "110%" },
};

function SceneCursor({ phase, reducedMotion }: { phase: ScenePhase; reducedMotion: boolean }) {
  const position = cursorPositions[phase];

  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ left: position.left, top: position.top, opacity: phase === "examining" ? 0 : 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute z-40"
    >
      <MousePointer2 className="h-7 w-7 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} />
      {(phase === "button-click" || phase === "evidence-click" || phase === "evidence-review") && !reducedMotion ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.4, 1.8] }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="absolute -left-2 -top-2 h-9 w-9 rounded-full border border-[#0B74DE]/55"
        />
      ) : null}
    </motion.div>
  );
}

function Navbar() {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-[#E1E1E1] bg-white px-5 sm:px-7 lg:px-9">
      <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#18191A] text-[12px] font-semibold text-white">M</div><span className="brand-wordmark text-[17px] text-[#18191A]">Margin</span></div>
      <div className="flex items-center gap-4 sm:gap-6"><div className="hidden h-9 w-[clamp(180px,26vw,330px)] items-center gap-2 rounded-[8px] border border-[#DEDEDE] bg-[#FAFAFA] px-3 sm:flex"><Search className="h-4 w-4 text-[#858787]" strokeWidth={1.65} /><span className="h-3 w-px bg-[#E6E6E6]" /></div><Store className="h-[18px] w-[18px] text-[#5E6061]" strokeWidth={1.7} /><div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#D8D8D8] bg-white text-[#272829]"><Mail className="h-[18px] w-[18px]" strokeWidth={1.7} /></div></div>
    </header>
  );
}

function ScopeRow({ label, value }: { label: string; value: string }) {
  return <div className="grid gap-1 border-b border-[#EEEEEE] py-3 last:border-b-0 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-4"><span className="text-[11px] font-medium text-[#77797A]">{label}</span><span className="text-[12px] font-semibold tracking-tight text-[#222425]">{value}</span></div>;
}

function EvidenceReadiness() {
  return <section className="rounded-[8px] border border-[#DCE5EA] bg-white px-5 py-5 sm:px-7 sm:py-6">
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#EEEEEE] pb-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Substance &amp; evidence readiness</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#18191A]">5 of 6 source streams staged</h2></div><span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[10px] font-semibold text-[#315F89]">1 blocking gap isolated</span></div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2">{evidenceStreams.map(([title, detail, staged]) => <div key={title} className={`flex items-start gap-3 rounded-[7px] border px-3 py-3 ${staged ? "border-[#E2E9EC] bg-[#FCFDFD]" : "border-[#E8D8D8] bg-[#FFF9F7]"}`}><span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${staged ? "bg-[#EAF4ED] text-[#3F6B4E]" : "bg-[#FFF0EC] text-[#B85443]"}`}>{staged ? "✓" : "!"}</span><div className="min-w-0"><p className="text-[11px] font-semibold tracking-tight text-[#303638]">{title}</p><p className="mt-0.5 text-[10px] leading-4 text-[#77797A]">{detail}{staged ? " · Staged" : " · Missing · Blocking close"}</p></div></div>)}</div>
    <p className="mt-4 border-t border-[#EEEEEE] pt-3 text-[11px] leading-5 text-[#66737F]">The settlement payout detail is isolated as the sole gap preventing a full cash-to-ledger tie-out.</p>
  </section>;
}

function ControlGuardrails() {
  const guardrails = [
    ["Substance over claim", "Provider reports remain unverified assertions until tied to Amazon settlement and bank realization."],
    ["Zero silent assumptions", "Missing payout detail and any unverified settlement link stay explicitly flagged."],
    ["Non-invasive read-only trace", "Source ledgers and Seller Central records remain untouched throughout verification."],
  ];
  return <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-7 sm:py-6"><div className="mb-2 flex items-center gap-2 border-b border-[#EEEEEE] pb-4"><BookOpen className="h-4 w-4 text-[#315F89]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Control guardrails active</h2></div><div className="divide-y divide-[#EEEEEE]">{guardrails.map(([title, description]) => <div key={title} className="grid gap-1 py-3 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-5"><p className="text-[11px] font-semibold tracking-tight text-[#3E596C]">{title}</p><p className="text-[11px] leading-5 text-[#666869]">{description}</p></div>)}</div></section>;
}

function CurrentInfoBoundary({ onContinue }: { onContinue: () => void }) {
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-3 py-5 font-google-sans text-[#182026] sm:px-6 sm:py-8 lg:px-10 lg:py-10"><div className="mx-auto w-full max-w-[1500px]"><FinancialResolutionWorkflow sceneZero workspaceNative /><div className="flex justify-end border-t border-[#E1E6E8] px-1 pt-5 sm:px-2"><button type="button" onClick={onContinue} className="rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black">Continue</button></div></div></motion.div>;
}

function EvidenceControlShell({ reducedMotion, showComplete, onComplete }: { reducedMotion: boolean; showComplete: boolean; onComplete: () => void }) {
  const chain = [
    ["Expected inbound", "ShipmentPlan-FBA18QZ7M4K2.json", "0.99"],
    ["Observed delivery", "POD-FBA18QZ7M4K2.pdf", "0.98"],
    ["Commercial & PO basis", "INV-2026-1847.pdf · PO-2026-1847.xlsx", "0.96 / 0.94"],
    ["Observed Amazon outcome", "RECEIVE-ONT8-1847.csv · 48 vs. 42 (−6)", "0.99"],
    ["Movement, settlement & reimb.", "FBA-InventoryMovement-Q1.csv · SETTLE-2026-Q1.csv", "0.93 / 0.97"],
    ["ERP & case trail", "ERP-Inventory-Variance-Q1.xlsx · Case 19822888381", "0.91 / 0.89"],
  ];

  return <div className="min-h-full bg-[#F4F8FA] px-3 py-4 font-google-sans text-[#182026] sm:px-5 sm:py-6 lg:px-8">
    <div className="mx-auto w-full max-w-[1420px] rounded-[10px] border border-[#C9D9E1] bg-[#FBFCFC] shadow-[0_12px_36px_rgba(37,49,58,0.08)]">
      <header className="border-b border-[#DCE5EA] bg-white px-4 py-4 sm:px-6 sm:py-5 lg:px-8"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607887]">Forensic financial control desk</p><h1 className="mt-1 text-[20px] font-semibold tracking-tight text-[#18191A] sm:text-[27px]">EVT-FBA-2026-0001847</h1><p className="mt-1 text-[11px] leading-5 text-[#66737F]">Shipment FBA18QZ7M4K2 · ASIN NS-AIR-PURIFIER-3PK · Node ONT8 · Entity / Account NTH-US-01</p></div><div className="flex flex-wrap gap-2 text-[10px] font-semibold"><span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[#315F89]">Permitted for Finance Review</span><span className="rounded-full bg-[#F1F3F4] px-2.5 py-1 text-[#56636B]">Not auto-approved</span></div></div><div className="mt-4 grid gap-px overflow-hidden rounded-[8px] border border-[#DCE5EA] bg-[#DCE5EA] sm:grid-cols-3"><div className="bg-[#F8FBFC] px-3 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8A99A3]">Headline variance</p><p className="mt-1 text-[13px] font-semibold text-[#182026]">48 expected vs. 42 received</p><p className="mt-0.5 text-[10px] text-[#66737F]">−6 units at ONT8</p></div><div className="bg-[#F8FBFC] px-3 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8A99A3]">Supported exposure</p><p className="mt-1 text-[13px] font-semibold text-[#182026]">$388.50</p><p className="mt-0.5 text-[10px] text-[#66737F]">6 × $64.75 unit-cost basis</p></div><div className="bg-[#F8FBFC] px-3 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8A99A3]">Readiness &amp; run</p><p className="mt-1 text-[13px] font-semibold text-[#182026]">10 / 12 source classes staged</p><p className="mt-0.5 text-[10px] text-[#66737F]">2 non-material outstanding · NTH-US-Q1-2026-0904</p></div></div></header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(190px,0.7fr)_minmax(0,1.6fr)_minmax(230px,0.85fr)] lg:items-start">
        <aside className="rounded-[8px] border border-[#DCE5EA] bg-white p-4"><div className="border-b border-[#EEEEEE] pb-3"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Event chain</p><p className="mt-1 text-[11px] leading-4 text-[#66737F]">Sequence and match score</p></div><div className="mt-3 space-y-3">{chain.map(([stage, detail, score], index) => <div key={stage} className="relative pl-4"><span className={`absolute left-0 top-1.5 h-2 w-2 rounded-full ${index === 3 ? "bg-[#F05A3C]" : "bg-[#4F8067]"}`} />{index < chain.length - 1 ? <span className="absolute bottom-[-12px] left-[3px] top-4 w-px bg-[#D6E0E4]" /> : null}<p className="text-[10px] font-semibold leading-4 text-[#303638]">{stage}</p><p className="mt-0.5 text-[9px] leading-4 text-[#7B8991]">{detail}</p><span className="text-[9px] font-semibold text-[#607887]">Match score {score}</span></div>)}</div><div className="mt-5 rounded-[7px] border border-[#E8D8D8] bg-[#FFF9F7] p-3"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8C5F5F]">Exception register</p><p className="mt-1 text-[11px] font-semibold text-[#4D4F50]">2 non-material classes outstanding</p><p className="mt-1 text-[10px] leading-4 text-[#8C5F5F]">Outstanding classes remain visible and are not masked inside the $388.50 position.</p></div></aside>
        <main className="min-w-0"><div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#DCE5EA] bg-white px-3 py-2.5"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Governed evidence workspace</p><p className="mt-0.5 text-[11px] text-[#66737F]">Evidence confidence scores show record linkage and control matching.</p></div><div className="flex rounded-[6px] border border-[#DCE5EA] bg-[#F7FAFC] p-0.5 text-[10px] font-semibold"><span className="rounded-[5px] bg-white px-2 py-1 text-[#315F89] shadow-sm">Evidence Population (10)</span><span className="px-2 py-1 text-[#7B8991]">Sufficiency Log (7)</span></div></div><EvidenceReviewOnly showComplete={showComplete} onComplete={onComplete} /></main>
        <aside className="rounded-[8px] border border-[#DCE5EA] bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Controller decision</p><h2 className="mt-2 text-[15px] font-semibold tracking-tight text-[#18191A]">Defensible position summary</h2><p className="mt-2 text-[11px] leading-5 text-[#66737F]">$388.50 is supported across inbound, delivery, receiving, settlement / reimbursement checks, and ERP / case records. No duplicate recovery is permitted; 2 non-material classes remain open.</p><div className="mt-4 border-t border-[#EEEEEE] pt-3"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8A99A3]">Boundary guardrails</p><div className="mt-2 space-y-2 text-[10px] leading-4 text-[#66737F]"><p>✓ Read-only posture confirmed</p><p>✓ Evidence before conclusion enforced</p><p>✓ Open exceptions remain visible at close</p></div></div><div className="mt-5 space-y-2"><button type="button" onClick={onComplete} className="w-full rounded-[7px] bg-[#18191A] px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-black">Approve Position for Review / Filing</button><button type="button" className="w-full rounded-[7px] border border-[#C9D9E2] bg-white px-3 py-2.5 text-[10px] font-semibold text-[#315F89] transition hover:bg-[#F7FAFC]">Request 2 Missing Sources</button><button type="button" className="w-full rounded-[7px] border border-[#DCE5EA] bg-white px-3 py-2.5 text-[10px] font-semibold text-[#56636B] transition hover:bg-[#F7FAFC]">Export Audit Packet</button></div></aside>
      </div>
    </div>
  </div>;
}

function EvidenceReviewInterlude({ reducedMotion, onComplete }: { reducedMotion: boolean; onComplete: () => void }) {
  const [showEvidence, setShowEvidence] = useState(reducedMotion || !DEMO_AUTO_PLAYBACK_ENABLED);
  const [showComplete, setShowComplete] = useState(reducedMotion || !DEMO_AUTO_PLAYBACK_ENABLED);
  useEffect(() => {
    if (!DEMO_AUTO_PLAYBACK_ENABLED || reducedMotion) return;
    const evidenceTimer = window.setTimeout(() => setShowEvidence(true), 650);
    const completeTimer = window.setTimeout(() => setShowComplete(true), 5000);
    const advanceTimer = window.setTimeout(onComplete, 6500);
    return () => { window.clearTimeout(evidenceTimer); window.clearTimeout(completeTimer); window.clearTimeout(advanceTimer); };
  }, [onComplete, reducedMotion]);
  return <motion.div initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="relative min-h-[calc(100vh-68px)] w-full flex-1 overflow-y-auto bg-[#FBFBFB]">{showEvidence ? <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="mx-auto min-h-[calc(100vh-68px)] w-full py-4"><EvidenceControlShell reducedMotion={reducedMotion} showComplete={showComplete} onComplete={onComplete} /></motion.div> : null}</motion.div>;
}

function BoundaryWorkspace({ phase, reducedMotion, onCommit, onEvidenceReviewComplete, onStartEvidenceReview }: { phase: ScenePhase; reducedMotion: boolean; onCommit: () => void; onEvidenceReviewComplete: () => void; onStartEvidenceReview: () => void }) {
  const examining = phase === "examining";
  const { caseFile } = useDemoFlow();
  const [showCurrentInfo, setShowCurrentInfo] = useState(false);
  const reportedAmount = caseFile.reportedAmount.toLocaleString("en-US");
  if (phase === "evidence-review") return <EvidenceReviewInterlude reducedMotion={reducedMotion} onComplete={onEvidenceReviewComplete} />;
  if (showCurrentInfo) return <CurrentInfoBoundary onContinue={() => setShowCurrentInfo(false)} />;
  return <motion.div initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
    <div className="mx-auto w-full max-w-[1120px]">
      <div className="border-b border-[#E4E4E4] pb-5"><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A969D]">Financial Queries / Engagement Perimeter</p><div className="mt-2 flex flex-wrap items-start justify-between gap-4"><div className="max-w-[850px]"><h1 className="text-[25px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[34px]">Initial Financial Position Review — Case 1842</h1><p className="mt-2 text-[12px] leading-5 text-[#5F686D] sm:text-[13px]">Margin has locked the investigation perimeter and mapped the evidentiary chain required to prove whether ${reportedAmount} in reported recovery represents real, closeable substance for Avenrow Commerce Group.</p><div className="mt-4 flex flex-wrap items-center gap-2"><button type="button" onClick={onStartEvidenceReview} className="rounded-[7px] border border-[#C9D9E2] bg-white px-3 py-2 text-[11px] font-semibold tracking-tight text-[#315F89] transition hover:bg-[#F7FAFC]">Evidence review</button><button type="button" data-demo-target="boundary-current-info" onClick={() => setShowCurrentInfo(true)} className="rounded-[7px] bg-[#18191A] px-3 py-2 text-[11px] font-semibold tracking-tight text-white transition hover:bg-black">Current info</button></div></div><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#EAF4ED] px-2.5 py-1 text-[10px] font-semibold text-[#3F6B4E]">Perimeter staged</span><span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[10px] font-semibold text-[#315F89]">Read-only</span></div></div><div className="mt-5 rounded-[9px] border border-[#C9D9E2] bg-[#F7FAFC] px-4 py-4 sm:px-5 sm:py-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Material question under examination</p><p className="mt-2 max-w-[900px] text-[18px] font-semibold leading-7 tracking-tight text-[#182026] sm:text-[22px] sm:leading-8">Does provider case 1842’s reported ${reportedAmount} represent verified economic substance—issued by Amazon, realized in cash, free of reversal exposure, and defensible for Q1 2026 close?</p><p className="mt-3 text-[11px] leading-5 text-[#6D7B83]">Claimed recovery: ${reportedAmount} · Entity: Avenrow Commerce Group (US) · Marketplace: Amazon US · Period: Q1 2026 · Mode: Read-only</p><p className="mt-1 text-[11px] font-semibold text-[#3F6B4E]">Status: Perimeter staged → Ready for read-only examination</p></div></div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(270px,0.8fr)]"><section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-7 sm:py-6"><div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEEEE] pb-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#607887]">Review perimeter</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#18191A]">Ring-fenced scope</h2></div><span className="rounded-full bg-[#EEF1F3] px-2.5 py-1 text-[10px] font-semibold text-[#56636B]">Inside perimeter</span></div><div>{scopeRows.map(([label, value]) => <ScopeRow key={label} label={label} value={value} />)}</div><div className="mt-5 border-t border-[#EEEEEE] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A969D]">Explicit exclusions</p><div className="mt-2 grid gap-2 sm:grid-cols-2">{exclusions.map((item) => <div key={item} className="flex items-start gap-2 text-[11px] leading-4 text-[#66737F]"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8C0C3]" />{item}</div>)}</div></div><div className="mt-6 border-t border-[#EEEEEE] pt-5"><SceneCursorTarget scene={2} label="Lock Perimeter & Run Read-Only Trace" targetId="begin-examination" completeLabel="Read-only trace started" onCommit={onCommit} /><p className={`mt-3 text-[11px] leading-5 tracking-tight ${examining ? "text-[#3F6B4E]" : "text-[#66737F]"}`}>{examining ? "The Q1 scope is locked and the read-only evidence-to-ledger trace is running." : "Commits the Q1 2026 scope and traces all 5 staged streams while flagging the missing settlement payout detail."}</p></div></section><EvidenceReadiness /></div>
      <div className="mt-5"><ControlGuardrails /></div>
    </div>
  </motion.div>;
}

export default function DemoSceneTwo({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ScenePhase>(embedded ? "scope" : reducedMotion ? "examining" : "scope");
  useEffect(() => {
    if (!DEMO_AUTO_PLAYBACK_ENABLED) return;
    if (embedded) {
      const timeline: Array<[number, ScenePhase]> = [[1200, "evidence-hover"], [2200, "evidence-click"], [2950, "evidence-review"]];
      const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }
    if (reducedMotion) { setPhase("examining"); return; }
    const timeline: Array<[number, ScenePhase]> = [[1500, "button-hover"], [2800, "button-click"], [3650, "examining"]];
    const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [embedded, reducedMotion]);
  useEffect(() => {
    if (!DEMO_AUTO_PLAYBACK_ENABLED || !embedded || phase !== "button-hover") return;
    const clickTimer = window.setTimeout(() => setPhase("button-click"), 850);
    const commitTimer = window.setTimeout(() => { document.querySelector<HTMLButtonElement>('[data-demo-target="begin-examination"]')?.click(); }, 1250);
    const examineTimer = window.setTimeout(() => setPhase("examining"), 1650);
    return () => { window.clearTimeout(clickTimer); window.clearTimeout(commitTimer); window.clearTimeout(examineTimer); };
  }, [embedded, phase]);
  return <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}><section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>{!embedded && <Navbar />}{!embedded && <SceneFlowControls current={2} />}{DEMO_AUTO_PLAYBACK_ENABLED ? <SceneCursor phase={phase} reducedMotion={reducedMotion} /> : null}<BoundaryWorkspace phase={phase} reducedMotion={reducedMotion} onCommit={() => setPhase("examining")} onStartEvidenceReview={() => setPhase("evidence-review")} onEvidenceReviewComplete={() => setPhase("button-hover")} /></section></main>;
}
