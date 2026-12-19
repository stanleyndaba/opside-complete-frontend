import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity } from "lucide-react";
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
import type { AddonSceneId } from "./DemoAddonSceneCatalog";

const durations: Record<AddonSceneId, number> = {
  "evidence-analysis": 12000,
  "audit-findings": 10000,
  "activity-queue": 6500,
  "create-routine": 5500,
  "routine-plan": 9000,
  "all-routines": 9000,
  "implementing-routine": 8000,
  "proof-required": 9000,
  "evidence-required": 9000,
  "analysis-workspace": 12000,
  "building-controls": 11000,
  "reconciled-outcome": 12000,
  "recovery-position": 9000,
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

function RoutinePlan() {
  return <main className="min-h-screen bg-white px-5 py-10 font-google-sans text-[#182026] sm:px-10 sm:py-16"><div className="mx-auto max-w-[980px]"><p className="text-[10px] font-medium uppercase tracking-tight text-[#8B857F]">Generated control plan</p><h1 className="mt-2 text-[24px] font-medium tracking-tight sm:text-[32px]">Settlement Variance Control</h1><p className="mt-2 max-w-[620px] text-[12px] leading-5 text-[#77716B]">The proposed routine defines when Margin runs, what it reads, what it does, and what it produces.</p><div className="mt-10 grid gap-3 sm:grid-cols-2">{[["Schedule", "Every Monday at 09:00 UTC"], ["Sources", "Gmail · Amazon · Outlook · OneDrive · QuickBooks"], ["Instructions", "Reconcile settlement variance and deliver findings with sources attached"], ["Deliver", "Deliver findings with the supporting source records attached"]].map(([title, body]) => <article key={title} className="rounded-[10px] bg-[#F1F2F2] p-5"><p className="text-[10px] font-semibold uppercase tracking-tight text-[#8B857F]">{title}</p><p className="mt-3 text-[13px] leading-5 text-[#36404A]">{body}</p></article>)}</div></div></main>;
}

function AddonContent({ id, onComplete }: { id: AddonSceneId; onComplete: () => void }) {
  switch (id) {
    case "evidence-analysis": return <EvidenceAnalysisPanel onComplete={onComplete} presentation fullVersion />;
    case "audit-findings": return <AuditFindingsStage onComplete={() => undefined} />;
    case "activity-queue": return <ActivityQueue />;
    case "create-routine": return <CreateRoutine onComplete={onComplete} />;
    case "routine-plan": return <RoutinePlan />;
    case "all-routines": return <AllRoutines reduceMotion={false} />;
    case "implementing-routine": return <ImplementingRoutine reduceMotion={false} />;
    case "proof-required": return <ProofRequiredStage onComplete={() => undefined} />;
    case "evidence-required": return <EvidenceRequired showSearch={false} showSidebar={false} flat />;
    case "analysis-workspace": return <FinancialAnalysisWorkspace reduceMotion={false} />;
    case "building-controls": return <RoutineLibrary reduceMotion={false} />;
    case "reconciled-outcome": return <ReconciledAnomalies cards={__previewRecords} />;
    case "recovery-position": return <RecoveryPositionStage />;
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
      else onComplete();
    }, reduceMotion ? 900 : durations[id]);
    return () => window.clearTimeout(timer);
  }, [id, onComplete, reduceMotion]);
  useEffect(() => {
    if (id === "evidence-analysis" && evidenceRendered && minimumDisplayElapsed) onComplete();
  }, [evidenceRendered, id, minimumDisplayElapsed, onComplete]);
  return <AddonContent id={id} onComplete={id === "evidence-analysis" ? markEvidenceRendered : onComplete} />;
}
