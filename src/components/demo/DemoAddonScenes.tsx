import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Check } from "lucide-react";
import EvidenceRequired from "@/pages/EvidenceRequired";
import {
  AuditFindingsStage,
  EvidenceAnalysisPanel,
  ProofRequiredStage,
  ReconciledAnomalies,
  RecoveryPositionStage,
  __previewRecords,
} from "@/pages/DuplicatePipelinePreview";
import {
  AllRoutines,
  FinancialAnalysisWorkspace,
  ImplementingRoutine,
  RoutineLibrary,
} from "@/pages/Routine";
import DemoSceneOne from "@/pages/DemoSceneOne";
import { ErpSystemsScene } from "./ErpSystemsScene";
import type { AddonSceneId } from "./DemoAddonSceneCatalog";

const durations: Record<AddonSceneId, number> = {
  "evidence-analysis": 12000,
  "audit-findings": 10000,
  "activity-queue": 6500,
  "create-routine": 5500,
  "investigation-basis": 40000,
  "routine-plan": 9000,
  "all-routines": 9000,
  "implementing-routine": 8000,
  "proof-required": 9000,
  "evidence-required": 9000,
  "analysis-workspace": 12000,
  "building-controls": 11000,
  "reconciled-outcome": 12000,
  "recovery-position": 9000,
  "erp-systems": 18200,
};

const activityItems = [
  "Can the provider’s $42,800 claim be traced to Amazon reimbursement IDs?",
  "Do those reimbursement IDs map to Case 1842 and the underlying shipment events?",
  "Do shipment, receiving, and inventory records reconcile at the unit level?",
  "Can each supported event be followed into a specific settlement batch and credit line?",
  "Does the settlement credit trace through payout records to the bank and general ledger?",
  "Do later reversals, offsets, or duplicate credits break the trail—or change the Q1 balance?",
  "Which links in the evidence chain remain missing before Finance can recognize the recovery?",
];

function ActivityQueue() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(3);
  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % activityItems.length), 1050);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);
  return <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10 font-google-sans text-[#182026] sm:px-8"><div className="relative h-[600px] w-full max-w-[720px]" aria-label="Activity queue">{activityItems.map((item, index) => {
    const raw = (index - active + activityItems.length) % activityItems.length;
    const slot = raw > 3 ? raw - activityItems.length : raw;
    const distance = Math.abs(slot);
    const center = slot === 0;
    return <motion.div key={item} initial={false} animate={{ top: `calc(50% + ${slot * 76}px)`, width: `${center ? 100 : distance === 1 ? 86 : distance === 2 ? 72 : 58}%`, opacity: center ? 1 : distance === 1 ? 0.58 : distance === 2 ? 0.32 : 0.16 }} transition={{ duration: reduceMotion ? 0 : 0.82, ease: [0.22, 1, 0.36, 1] }} className={`absolute left-1/2 flex min-h-[62px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 px-5 text-[12px] leading-[1.35] tracking-tight sm:min-h-[72px] sm:px-8 sm:text-[15px] ${center ? "z-10 bg-white text-[#182026] shadow-[0_8px_22px_rgba(73,62,52,0.06)]" : "bg-[#F2F0EE] text-[#77716B]"}`}><Activity className="h-3 w-3 shrink-0" /><span className="whitespace-normal">{item}</span></motion.div>;
  })}</div></main>;
}

function CreateRoutine({ onComplete }: { onComplete: () => void }) {
  return <main className="flex min-h-screen items-center justify-center bg-white px-5 font-google-sans"><button type="button" onClick={onComplete} className="rounded-[22px] bg-[#111111] px-8 py-4 text-[16px] font-semibold text-white shadow-[0_12px_24px_rgba(17,17,17,0.12)]">+ Prepare Investigation</button></main>;
}

const integrityControls = [
  ["Define the investigation boundary", "Confirm the marketplace, legal entity, case or event, and review period before examining records."],
  ["Confirm source permissions", "Use only approved sources and permitted access; don’t change source-system records."],
  ["Establish evidence lineage", "Keep every finding traceable to its supporting source record."],
  ["Reconcile the financial trail", "Connect the case and event to shipment, receiving, inventory, settlement, payout, and ledger records."],
  ["Test for duplicates and adjustments", "Check for duplicate credits, reversals, offsets, and amounts already accounted for."],
  ["Preserve uncertainty", "Keep missing, conflicting, or incomplete evidence unresolved; don’t fill gaps by assumption."],
  ["Hold the decision boundary", "Prepare findings for review; don’t file, post, or close without the required approval."],
];

function RoutinePlan({ onComplete }: { onComplete: () => void }) {
  const reduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [checkedCount, setCheckedCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    const pointDelay = reduceMotion ? 0 : 310;
    const checkDelay = reduceMotion ? 0 : 280;
    let elapsed = 0;

    integrityControls.forEach((_, index) => {
      timers.push(window.setTimeout(() => setVisibleCount(index + 1), elapsed));
      elapsed += pointDelay;
      timers.push(window.setTimeout(() => setCheckedCount(index + 1), elapsed));
      elapsed += checkDelay;
    });

    timers.push(window.setTimeout(() => setExiting(true), elapsed + 1000));
    timers.push(window.setTimeout(onComplete, elapsed + 1320));
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete, reduceMotion]);

  return <main className="flex min-h-screen items-center bg-white px-5 py-8 font-google-sans text-[#182026] sm:px-10 sm:py-10"><motion.div animate={exiting ? { opacity: 0, y: -28 } : { opacity: 1, y: 0 }} transition={{ duration: exiting ? 0.28 : 0.35, ease: [0.22, 1, 0.36, 1] }} className="mx-auto w-full max-w-[1040px]"><p className="text-[10px] font-medium uppercase tracking-tight text-[#8B857F]">Investigation setup</p><h1 className="mt-2 text-[25px] font-medium tracking-tight sm:text-[32px]">Investigation Integrity Controls</h1><p className="mt-2 max-w-[760px] text-[12px] leading-5 text-[#77716B]">Before examination begins, the investigation establishes its scope, source boundaries, evidence rules, and decision controls.</p><div className="mt-6 max-w-[780px]" aria-label="Progressive investigation integrity controls">{integrityControls.slice(0, visibleCount).map(([title, body], index) => <motion.article key={title} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={exiting ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }} transition={{ duration: exiting ? 0.2 : reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }} className="flex items-start gap-3 border-b border-[#E7E9E9] bg-white py-3.5 last:border-b-0 sm:gap-4 sm:py-4"><span aria-hidden="true" className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#34845A] text-white"><Check className={`h-3 w-3 transition-opacity duration-150 ${checkedCount > index ? "opacity-100" : "opacity-0"}`} strokeWidth={3} /></span><div className="min-w-0"><p className="text-[12px] font-semibold tracking-tight text-[#20282C]">{title}</p><p className="mt-1 text-[11px] leading-[1.5] text-[#30383C]">{body}</p></div></motion.article>)}</div></motion.div></main>;
}

function AddonContent({ id, onComplete }: { id: AddonSceneId; onComplete: () => void }) {
  switch (id) {
    case "evidence-analysis": return <EvidenceAnalysisPanel onComplete={onComplete} presentation fullVersion />;
    case "audit-findings": return <AuditFindingsStage onComplete={() => undefined} />;
    case "activity-queue": return <ActivityQueue />;
    case "create-routine": return <CreateRoutine onComplete={onComplete} />;
    case "investigation-basis": return <DemoSceneOne embedded onAddonComplete={onComplete} />;
    case "routine-plan": return <RoutinePlan onComplete={onComplete} />;
    case "all-routines": return <AllRoutines reduceMotion={false} onComplete={onComplete} />;
    case "implementing-routine": return <ImplementingRoutine reduceMotion={false} />;
    case "proof-required": return <ProofRequiredStage onComplete={() => undefined} />;
    case "evidence-required": return <EvidenceRequired showSearch={false} showSidebar={false} flat />;
    case "analysis-workspace": return <FinancialAnalysisWorkspace reduceMotion={false} />;
    case "building-controls": return <RoutineLibrary reduceMotion={false} />;
    case "reconciled-outcome": return <ReconciledAnomalies cards={__previewRecords} />;
    case "recovery-position": return <RecoveryPositionStage />;
    case "erp-systems": return <ErpSystemsScene onComplete={onComplete} />;
  }
}

export function DemoAddonScene({ id, onComplete }: { id: AddonSceneId; onComplete: () => void }) {
  const reduceMotion = useReducedMotion();
  const [evidenceRendered, setEvidenceRendered] = useState(false);
  const [minimumDisplayElapsed, setMinimumDisplayElapsed] = useState(false);
  const markEvidenceRendered = useCallback(() => setEvidenceRendered(true), []);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (id === "evidence-analysis") setMinimumDisplayElapsed(true);
      else if (id !== "investigation-basis" && id !== "routine-plan" && id !== "all-routines" && id !== "erp-systems") onComplete();
    }, reduceMotion ? 900 : durations[id]);
    return () => window.clearTimeout(timer);
  }, [id, onComplete, reduceMotion]);
  useEffect(() => {
    if (id === "evidence-analysis" && evidenceRendered && minimumDisplayElapsed) onComplete();
  }, [evidenceRendered, id, minimumDisplayElapsed, onComplete]);
  return <AddonContent id={id} onComplete={id === "evidence-analysis" ? markEvidenceRendered : onComplete} />;
}
