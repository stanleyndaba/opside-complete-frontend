import { ArrowRight, Check, ChevronDown, FileCheck2, Mail, Search, ShieldCheck, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

const positionRows = [
  ["What happened", "Documented"],
  ["What is supported", "Separated"],
  ["What is paid", "Verified"],
  ["What was reversed", "Recorded"],
  ["What remains unresolved", "Visible"],
  ["Who owns the next move", "Assigned"],
  ["Closure status", "Explicit"],
];

function ReviewOffer({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.08 }} className="mt-9 border-t-2 border-[#C4CCD1] pt-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#77797A]">Separate scope</p>
      <p className="mt-2 max-w-[750px] text-[12px] leading-5 text-[#59676F]">Use a new review only for a different account, marketplace, entity, period or material financial question.</p>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE3E7] pb-4"><div><p className="text-[10px] font-medium text-[#648094]">Expand this standard to another scope</p><h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#315F89]">Bounded Financial Position Review</h2><p className="mt-1 text-[11px] text-[#77797A]">For one additional account, marketplace, entity, period, or material financial question</p></div><div><p className="text-[21px] font-semibold tracking-tight text-[#222526]">$5,000 <span className="text-[11px] font-medium text-[#77797A]">fixed fee</span></p></div></div>
      <div className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-[11px] leading-5 text-[#666869]"><p>$2,500 at scope acceptance</p><p>$2,500 when the completed position is delivered</p></div>
      <p className="mt-4 text-[12px] font-semibold leading-5 text-[#36404A]">This does not restart or re-bill the Q1 position already established above.</p>
      <p className="mt-2 text-[11px] leading-5 text-[#59676F]">Use this when you want the same forensic clarity on a distinct question. New scope only.</p>
      <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-[10px] font-medium text-[#4D6676]">{["Read-only to begin", "Single defined scope", "No open-ended scan", "No unsupported recovery promise"].map((item) => <li key={item} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 shrink-0 text-[#4D7894]" strokeWidth={2} />{item}</li>)}</ul>
      <button type="button" className="mt-4 inline-flex items-center gap-2 border border-[#C7CDD0] bg-transparent px-3 py-2 text-[10px] font-semibold text-[#565859]">Scope a new bounded review ($5,000) <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} /></button>
    </motion.section>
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

function SceneHeader({ ready, started, reducedMotion }: { ready: boolean; started: boolean; reducedMotion: boolean }) {
  return <div className="border-b border-[#E4E4E4] pb-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Disposition</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">FBA inventory reimbursement — Q1 financial position</p></div><div className="flex flex-col items-start gap-1.5 sm:items-end"><motion.div animate={ready ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }} transition={{ duration: reducedMotion ? 0 : 0.35 }} className="rounded-full border px-3 py-1.5 text-[11px]">{ready ? "Position established" : "Recording the position"}</motion.div><span className="text-[9px] font-medium text-[#648094]">{started ? "Follow-through being tracked" : "Approved follow-through ready"}</span></div></div><p className="mt-3 max-w-[820px] text-[12px] leading-5 text-[#77797A]">The investigation is complete for this Q1 position. The remaining work is explicit, bounded, and assigned; a new review applies only to a separate scope.</p></div>;
}

function PositionSummary({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="mt-6 border-y border-[#DCE3E7] py-5">
      <div className="flex items-center gap-2"><FileCheck2 className="h-4 w-4 text-[#4D7894]" strokeWidth={1.7} /><div><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#648094]">Established position</p><h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#222526]">Financial position established</h2></div></div>
      <div className="mt-4 flex items-stretch overflow-x-auto border-y border-[#E6EBEE]">{positionRows.map(([label, value], index) => <div key={label} className="flex min-w-[150px] flex-1 items-center"><motion.div initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }} transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.06 }} className="min-w-0 flex-1 py-3"><p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#648094]">{value}</p><p className="mt-1 text-[10px] leading-4 text-[#77797A]">{label}</p></motion.div>{index < positionRows.length - 1 ? <span className="px-2 text-[12px] text-[#A5AAAC]" aria-hidden="true">→</span> : null}</div>)}</div>
      <div className="mt-4 border-l-2 border-[#79A88A] py-1 pl-4"><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5E8068]">Recorded conclusion</p><p className="mt-1 text-[13px] font-semibold leading-5 tracking-tight text-[#45684E]">$31,400 is supported as paid and reconciled. Defined unresolved items remain visible.</p></div>
    </motion.section>
  );
}

function DecisionOption({ title, detail, action, primary, muted, started, onClick }: { title: string; detail: string; action?: string; primary?: boolean; muted?: boolean; started?: boolean; onClick?: () => void }) {
  return <div className={`rounded-[8px] border px-4 py-4 ${muted ? "border-[#E2E2E2] bg-[#FCFCFC]" : primary ? "border-[#D4D6F0] bg-[#FAFAFF]" : "border-[#EBD1AE] bg-[#FFFBF5]"}`}><div className="flex items-start justify-between gap-3"><div><h3 className={`text-[13px] font-semibold tracking-tight ${muted ? "text-[#4D4F50]" : primary ? "text-[#424A92]" : "text-[#8D612F]"}`}>{title}</h3><p className="mt-1.5 text-[11px] leading-5 text-[#6C6E70]">{detail}</p></div>{primary ? <span className="rounded-full bg-[#EEF0FF] px-2 py-1 text-[9px] font-semibold text-[#5A61B9]">Recommended</span> : null}</div>{action && onClick ? <button type="button" onClick={onClick} className={`mt-3 inline-flex w-full items-center justify-between rounded-[6px] border px-3 py-2.5 text-left text-[11px] font-semibold ${started ? "border-[#CFE3D5] bg-[#F8FCF9] text-[#45684E]" : primary ? "border-[#5A61B9] bg-[#5A61B9] text-white" : "border-[#DADADA] bg-white text-[#565859]"}`}>{started ? <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5" strokeWidth={2} />{action}</span> : action}<ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} /></button> : null}</div>;
}

function DecisionPanel({ visible, started, onStart, standardOpen, onToggleStandard, reducedMotion }: { visible: boolean; started: boolean; onStart: () => void; standardOpen: boolean; onToggleStandard: () => void; reducedMotion: boolean }) {
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12 }} className="mt-8 border-t-2 border-[#AABBC5] pt-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#648094]">Move forward on this position</p>
      <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#222526]">Continue the approved work and track the open items.</h2>
      <p className="mt-3 text-[12px] leading-5 text-[#59676F]">No new review or spend is required for Q1. The position is established; the next step is to carry the defined work to closure.</p>
      <p className="mt-4 text-[14px] font-semibold leading-6 tracking-tight text-[#27333A]">The Q1 investigation is complete. The remaining work is explicit, bounded and assigned.</p>
      <p className="mt-2 text-[13px] font-semibold tracking-tight text-[#315F89]">No new review is required for this position.</p>
      <div className="mt-5 border-y border-[#DCE3E7]">
        <div className="hidden grid-cols-[170px_90px_minmax(0,1.4fr)_minmax(0,1fr)] gap-4 border-b border-[#AABBC5] py-2 text-[9px] font-semibold uppercase tracking-[0.09em] text-[#68757B] sm:grid"><span>Owner</span><span>Amount</span><span>Required next move</span><span>Closure condition</span></div>
        <div className="grid gap-2 border-b border-[#E5EAED] py-4 sm:grid-cols-[170px_90px_minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-4"><p className="text-[11px] font-semibold text-[#315F89]">Margin</p><p className="text-[12px] font-semibold text-[#315F89]">$4,200</p><p className="text-[11px] leading-5 text-[#45684E]">Continue the authorized payout trace and verify cash or record an exception. Follow up on the provider as required.</p><p className="text-[11px] leading-5 text-[#59676F]">Cash verified or exception recorded.</p></div>
        <div className="grid gap-2 py-4 sm:grid-cols-[170px_90px_minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-4"><p className="text-[11px] font-semibold text-[#315F89]">Finance + Operations</p><p className="text-[12px] font-semibold text-[#315F89]">$5,700</p><p className="text-[11px] leading-5 text-[#4D6676]">Apply the ledger treatment and supply the missing evidence already assigned to your team.</p><p className="text-[11px] leading-5 text-[#59676F]">Assigned items completed or gap formally accepted.</p></div>
      </div>
      <p className="mt-4 text-[11px] font-semibold leading-5 text-[#36404A]">The position is established. The work now moves by ownership, not by reopening the investigation.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" onClick={onStart} disabled={started} className={`inline-flex items-center justify-between gap-6 border px-4 py-2.5 text-left text-[11px] font-semibold ${started ? "border-[#CFE3D5] bg-[#F8FCF9] text-[#45684E]" : "border-[#18191A] bg-[#18191A] text-white"}`}><span>{started ? "Approved follow-through is being tracked" : "Continue approved follow-through & track open items"}</span>{started ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />}</button></div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[#CFE3D5] bg-[#F5FAF6] px-4 py-3"><div><p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#5E8068]">Current scope</p><p className="mt-1 text-[11px] font-semibold text-[#45684E]">Q1 position established · Approved follow-through active</p><p className="mt-1 text-[10px] leading-4 text-[#59676F]">The approved follow-through is being tracked within the existing Q1 boundary. No new spend or scope expansion has been introduced.</p></div><div className="flex flex-wrap gap-x-4 gap-y-1 text-[9px] font-semibold text-[#45684E]"><span>No new review</span><span>No new spend</span><span>No scope expansion</span></div></div>
      <button type="button" onClick={onToggleStandard} aria-expanded={standardOpen} className="mt-4 flex w-full items-center justify-between border-t border-[#E7EDF0] pt-4 text-left text-[11px] font-medium text-[#315F89]"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} />View the evidence standard</span><motion.span animate={{ rotate: standardOpen ? 180 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}><ChevronDown className="h-3.5 w-3.5" strokeWidth={1.8} /></motion.span></button>
      <AnimatePresence initial={false}>{standardOpen ? <motion.p initial={reducedMotion ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} className="mt-2 text-[10px] text-[#68757B]">The evidence standard is expanded below.</motion.p> : null}</AnimatePresence>
    </motion.section>
  );
}

function EvidenceStandard({ visible, expanded, reducedMotion, detailedItems }: { visible: boolean; expanded: boolean; reducedMotion: boolean; detailedItems?: Array<[string, string]> }) {
  const defaultItems = ["Defined question", "Visible evidence boundary", "Accountable ownership", "Recorded closure"];
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }} transition={{ duration: reducedMotion ? 0 : 0.4 }} className="mt-7 border-t border-[#DCE3E7] py-4">
      <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#5A61B9]" strokeWidth={1.8} /><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">Evidence standard</h2></div>
      <p className="mt-2 max-w-[900px] text-[12px] leading-5 text-[#66688E]">The next step is justified only when the question, evidence boundary, ownership, authority, and closure condition are clear.</p>
      <AnimatePresence initial={false}>{expanded ? <motion.div initial={reducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }} className="overflow-hidden"><p className="mt-3 text-[11px] leading-5 text-[#68757B]">This path stays inside the existing Q1 scope and approved boundary.</p>{detailedItems ? <dl className="mt-2 grid gap-x-6 sm:grid-cols-2">{detailedItems.map(([label, value]) => <div key={label} className="border-b border-[#ECECF1] py-2"><dt className="text-[10px] font-semibold text-[#5D6087]">{label}</dt><dd className="mt-1 text-[10px] leading-4 text-[#68757B]">{value}</dd></div>)}</dl> : <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#E7E7EF] py-3 text-[10px] font-medium text-[#5D6087]">{defaultItems.map((item) => <span key={item}>{item}</span>)}</div>}</motion.div> : null}</AnimatePresence>
    </motion.section>
  );
}

function CommercialWorkspace({ flow, started, setStarted, standardOpen, setStandardOpen, reducedMotion, stage, embedded }: { flow: ReturnType<typeof useDemoFlow>; started: boolean; setStarted: (value: boolean) => void; standardOpen: boolean; setStandardOpen: (value: boolean) => void; reducedMotion: boolean; stage: number; embedded: boolean }) {
  return (
    <div className="min-h-full overflow-y-auto bg-[#FBFBFB] px-5 py-6 sm:px-8 sm:py-7 lg:px-10"><div className="mx-auto w-full max-w-[1120px]">
      <SceneHeader ready={stage >= 3} started={started} reducedMotion={reducedMotion} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-[#E4E4E4] pb-3 text-[10px] text-[#686A6B]"><span className="font-medium text-[#343637]">{flow.caseFile.title} · Account A · Amazon US · January 1–March 31</span><span>Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong></span></div>
      <PositionSummary visible={stage >= 1} reducedMotion={reducedMotion} />
      <DecisionPanel visible={stage >= 2} started={started} onStart={() => setStarted(true)} standardOpen={standardOpen} onToggleStandard={() => setStandardOpen(!standardOpen)} reducedMotion={reducedMotion} />
      <EvidenceStandard visible={stage >= 2} expanded={started || standardOpen} reducedMotion={reducedMotion} />
      <ReviewOffer visible={stage >= 2} reducedMotion={reducedMotion} />
      <AnimatePresence>{stage >= 3 ? <motion.p initial={reducedMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="mt-6 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The next decision is smaller because the position is established first.</motion.p> : null}</AnimatePresence>
      <p className="mt-5 border-t border-[#E4E4E4] pt-4 text-[12px] font-medium leading-5 text-[#4D4F50]">The position is established, the approved follow-through is being tracked and any additional review remains separate and customer-controlled.</p>
      {embedded ? <SceneCursorTarget scene={10} label="Start the bounded financial position review" completeLabel="Bounded financial position review started" onCommit={() => { setStarted(true); flow.startNextStep(); }} /> : null}
    </div></div>
  );
}

function EmbeddedNextStepWorkspace() {
  const flow = useDemoFlow();
  const reducedMotion = useReducedMotion() ?? false;
  const [standardOpen, setStandardOpen] = useState(false);
  const started = flow.nextStep.started;
  const evidenceStandard: [string, string][] = [
    ["Defined question", "One financial question is named before work begins."],
    ["Visible evidence boundary", "Records, entity, marketplace, and period are explicit."],
    ["Accountable ownership", "Margin and customer responsibilities are separated."],
    ["Authority boundary", "No consequential action happens without approval."],
    ["Recorded closure", "The result is verified or marked unresolved with a reason."],
  ];

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]"><div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"><div className="mx-auto w-full max-w-[1120px]">
      <header className="border-b border-[#E4E4E4] pb-5"><div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Disposition</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p><p className="mt-2 text-[11px] font-semibold tracking-tight text-[#56636B]">Provider-reported baseline: $42,800 · Account A · Amazon US · January 1–March 31</p></div><div className="flex flex-col items-start gap-1.5 sm:items-end"><span className="rounded-full border border-[#CFE3D5] bg-[#EAF4ED] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#3F6B4E]">Position established</span><span className={`text-[9px] font-medium ${started ? "text-[#3F6B4E]" : "text-[#648094]"}`}>{started ? "Follow-through being tracked" : "Approved follow-through ready"}</span></div></div><p className="mt-3 max-w-[820px] text-[12px] leading-5 text-[#77797A]">The investigation is complete for this Q1 position. The remaining work is explicit, bounded, and assigned; a new review applies only to a separate scope.</p></header>
      <p className="mt-5 max-w-[900px] text-[14px] font-medium leading-6 tracking-tight text-[#343637]">Finance can now move forward without reopening the investigation: recognize what is supported, keep the open position controlled, and carry each assigned item to its closure condition.</p>
      <PositionSummary visible reducedMotion={reducedMotion} />
      <DecisionPanel visible started={started} onStart={() => { setStarted(true); flow.startNextStep(); }} standardOpen={standardOpen} onToggleStandard={() => setStandardOpen(!standardOpen)} reducedMotion={reducedMotion} />
      <EvidenceStandard visible expanded={standardOpen} detailedItems={evidenceStandard} reducedMotion={reducedMotion} />
      <SceneCursorTarget scene={10} label="Continue approved follow-through & track open items" completeLabel="Approved follow-through being tracked" onCommit={() => flow.startNextStep()} />
      <ReviewOffer visible reducedMotion={reducedMotion} />
      <p className="mt-6 border-t border-[#E4E4E4] pt-5 text-[13px] font-medium leading-5 tracking-tight text-[#4D4F50]">{started ? "The approved follow-through is now being tracked within the existing Q1 boundary. No new spend or scope expansion has been introduced." : "The Q1 position is established. The immediate path is operational follow-through, not another review."}</p>

      <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">{started ? "The approved follow-through is now recorded as the next step. The scope remains defined and customer-controlled decisions remain outside it." : "The next decision is smaller because the financial position was established first."}</p><p className="mt-2 text-[14px] font-medium tracking-tight text-[#4D4F50]">Margin does not ask you to commit to more work than the evidence justifies.</p>
      <p className="mt-4 border-t border-[#E4E4E4] pt-4 text-[12px] font-medium leading-5 text-[#4D4F50]">The position is established, the approved follow-through is being tracked and any additional review remains separate and customer-controlled.</p>
    </div></div></main>
  );
}

export default function DemoSceneTen({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [stage, setStage] = useState(embedded ? 0 : reducedMotion ? 3 : 0);
  const [started, setStarted] = useState(false);
  const [standardOpen, setStandardOpen] = useState(false);

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) { setStage(3); return; }
    setStage(0);
    const timers = [window.setTimeout(() => setStage(1), 700), window.setTimeout(() => setStage(2), 1450), window.setTimeout(() => setStage(3), 2200)];
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  if (embedded) return <EmbeddedNextStepWorkspace />;

  return <main className="demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"><section className="relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"><Navbar /><SceneFlowControls current={10} /><CommercialWorkspace flow={flow} started={started} setStarted={setStarted} standardOpen={standardOpen} setStandardOpen={setStandardOpen} reducedMotion={reducedMotion} stage={stage} embedded={false} /></section></main>;
}
