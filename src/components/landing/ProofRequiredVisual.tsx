import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const proofSteps = [
  { label: "Settlement and fee records", text: "Relevant settlement periods, fee events, reimbursements, reversals, offsets, and Amazon-recognized amounts within the defined scope.", highlights: ["settlement periods", "reimbursements, reversals, offsets", "Amazon-recognized amounts"] },
  { label: "Fulfillment and inventory events", text: "Shipment, receiving, inventory, return, removal, and fulfillment records tied to the affected financial events.", highlights: ["Shipment, receiving, inventory", "affected financial events"] },
  { label: "Entity and marketplace context", text: "Account, legal entity, marketplace, currency, reporting period, SKU, order, and shipment identifiers required to establish entitlement.", highlights: ["legal entity, marketplace, currency", "shipment identifiers", "establish entitlement"] },
  { label: "Event identity and source population", text: "Shipment, order, SKU, ASIN, receiving, case, and settlement identifiers required to bind every source record to the same canonical financial event.", highlights: ["every source record", "same canonical financial event"] },
  { label: "Policy and entitlement basis", text: "Applicable Amazon policy, event dates, reimbursement window, fee basis, valuation method, and eligibility conditions used to test whether recovery is justified.", highlights: ["Applicable Amazon policy", "reimbursement window", "eligibility conditions"] },
  { label: "Prior response and recovery history", text: "Previous claims, credits, reversals, offsets, Amazon responses, evidence requests, and unresolved residuals required to prevent duplicate recovery.", highlights: ["Previous claims, credits, reversals, offsets", "Amazon responses", "prevent duplicate recovery"] },
  { label: "Financial reconciliation records", text: "Expected entitlement, Amazon response, payout activity, ledger treatment, and remaining variance required to establish the final position.", highlights: ["Expected entitlement", "remaining variance", "final position"] },
] as const;

function TypewriterText({ text, speed = 3, delay = 70, onComplete }: { text: string; speed?: number; delay?: number; onComplete?: () => void }) {
  const reduceMotion = useReducedMotion();
  const [visibleText, setVisibleText] = useState(reduceMotion ? text : "");
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (reduceMotion) {
      setVisibleText(text);
      onCompleteRef.current?.();
      return;
    }
    setVisibleText("");
    let index = 0;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1;
        setVisibleText(text.slice(0, index));
        if (index >= text.length) {
          if (interval) window.clearInterval(interval);
          onCompleteRef.current?.();
        }
      }, speed);
    }, delay);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [delay, reduceMotion, speed, text]);

  return <span>{visibleText}{!reduceMotion && visibleText.length < text.length ? <span className="ml-0.5 inline-block h-[0.9em] w-px translate-y-[0.12em] bg-[#8A99A5]" aria-hidden="true" /> : null}</span>;
}

function HighlightedProofText({ text, highlights }: { text: string; highlights: readonly string[] }) {
  const parts: Array<{ text: string; highlighted: boolean }> = [];
  let cursor = 0;
  const matches = highlights.flatMap((highlight) => {
    const start = text.indexOf(highlight);
    return start >= 0 ? [{ start, end: start + highlight.length }] : [];
  }).sort((a, b) => a.start - b.start);
  matches.forEach(({ start, end }) => {
    if (start < cursor) return;
    if (start > cursor) parts.push({ text: text.slice(cursor, start), highlighted: false });
    parts.push({ text: text.slice(start, end), highlighted: true });
    cursor = end;
  });
  if (cursor < text.length) parts.push({ text: text.slice(cursor), highlighted: false });
  return <>{parts.map((part, index) => part.highlighted ? <mark key={`${part.text}-${index}`} className="rounded-[2px] bg-[#DDEBFF] px-0.5 text-[#30343B] [box-decoration-break:clone]">{part.text}</mark> : <span key={`${part.text}-${index}`}>{part.text}</span>)}</>;
}

function ProofStep({ label, text, highlights, index, status, demoMode, onComplete }: { label: string; text: string; highlights: readonly string[]; index: number; status: "done" | "active" | "pending"; demoMode: boolean; onComplete?: () => void }) {
  const reduceMotion = useReducedMotion();
  const isVisible = reduceMotion || status !== "pending";
  const isActive = reduceMotion || status === "active";
  return (
    <motion.div
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 8 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-3 py-2.5"
      aria-hidden={!isVisible}
    >
      <div className={cn("relative flex shrink-0 justify-center", demoMode ? "w-4" : "w-3")}>
        {demoMode ? <motion.span initial={false} animate={{ scale: isVisible ? 1 : 0, opacity: isVisible ? 1 : 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }} className="relative z-10 mt-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#4169D7] text-white ring-2 ring-white" aria-hidden="true"><Check className="h-2 w-2" strokeWidth={3} /></motion.span> : <motion.span initial={false} animate={{ scale: isVisible ? 1 : 0, opacity: isVisible ? 1 : 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }} className="relative z-10 mt-1.5 h-[5px] w-[5px] rounded-full bg-[#6A8795] ring-2 ring-white" aria-hidden="true" />}
        {index > 0 ? <span className={cn("absolute bottom-1/2 left-1/2 w-px -translate-x-1/2 bg-[#C9D6DE]", status === "pending" ? "h-0" : "h-1/2")} aria-hidden="true" /> : null}
        {index < proofSteps.length - 1 ? <span className={cn("absolute left-1/2 top-3 h-[calc(100%+6px)] w-px -translate-x-1/2 bg-[#C9D6DE]", status === "done" ? "opacity-100" : "opacity-0")} aria-hidden="true" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className={cn("text-[10px] font-medium tracking-tight", demoMode ? "text-[#182026]" : "text-[#66737F]")}>{label}</p>
        <p className="mt-1 text-[11px] leading-5 text-[#4D5B66]">{demoMode ? (isVisible ? <HighlightedProofText text={text} highlights={highlights} /> : null) : isActive ? <TypewriterText text={text} onComplete={onComplete} /> : status === "done" ? <HighlightedProofText text={text} highlights={highlights} /> : null}</p>
      </div>
    </motion.div>
  );
}

function DemoProofWorkflow({ activeStep, supportStage, reduceMotion, workspaceNative }: { activeStep: number; supportStage: 0 | 1 | 2; reduceMotion: boolean; workspaceNative: boolean }) {
  const visible = (index: number) => reduceMotion || activeStep > index;
  const active = (index: number) => reduceMotion || activeStep === index;
  const reveal = (index: number) => ({
    initial: { opacity: 0, y: 5 },
    animate: { opacity: visible(index) || active(index) ? 1 : 0, y: visible(index) || active(index) ? 0 : 5 },
    transition: { duration: reduceMotion ? 0 : 0.48 },
  });
  const completedNode = "relative z-10 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#4169D7] text-white";
  const heading = "text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]";
  const item = (index: number, className: string) => {
    const step = proofSteps[index];
    return <motion.div key={step.label} {...reveal(index)} className={`relative origin-left ${className}`}>
      <div className="flex items-start gap-2"><span className={`${completedNode} mt-1`}><Check className="h-[5px] w-[5px]" strokeWidth={3} /></span><div className="min-w-0"><h4 className={heading}>{step.label}</h4><div className="mt-2 flex items-start gap-3"><img src="/red-pdf-document-icon-optimized.png" alt={`${step.label} source record`} className="h-[30px] w-[30px] shrink-0 object-contain" /><p className="max-w-[1120px] text-[12px] leading-5 text-[#747C80] sm:text-[15px] sm:leading-6">{step.text}</p></div></div></div>
    </motion.div>;
  };
  return <motion.div key="proof-required-workflow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className={`relative w-full ${workspaceNative ? "bg-transparent" : "bg-white"} px-3 py-3 font-google-sans text-[#182026] sm:px-8 sm:py-5 lg:px-16 lg:py-7`}>
    <div className="mx-auto max-w-[1500px]">
      <header className="px-1 pb-2 text-[#6D7478] sm:px-2 sm:pb-3">
        <p className="text-[10px] text-[#8A99A5]">Proof required</p>
        <h2 className="mt-1 text-[17px] font-normal tracking-[-0.025em] sm:text-[20px]">Record evidence to collect</h2>
        <p className="mt-1 max-w-[610px] text-[10px] leading-4 tracking-tight text-[#6B7280]">Margin will test the connected operating record across the defined marketplace and entity scope before requesting any additional evidence.</p>
        <p className="mt-2 text-[10px] leading-4 tracking-tight text-[#66737F]">Review basis: <strong className="font-semibold text-[#182026]">Cross-marketplace entitlement and settlement reconciliation</strong> · Scope: <strong className="font-semibold text-[#182026]">US · CA · UK · DE · 3 entities · 8 reporting periods</strong></p>
        <p className="mt-2 max-w-[560px] text-[10px] leading-4 tracking-tight text-[#98A5AE]">Settlement and entitlement review · 4 marketplaces · 3 entities · 8 reporting periods · REC-2026-0147 · Cross-marketplace recovery exposure</p>
        <div className="mt-2 flex flex-wrap gap-2"><span className="rounded-[10px] border-0 bg-[#EEF1F2] px-2 py-1 text-[10px] text-[#182026]">Cross-marketplace exposure</span><span className="rounded-[10px] border-0 bg-[#EEF1F2] px-2 py-1 text-[10px] font-medium text-[#182026]">Evidence under review</span></div>
      </header>
      <section aria-label="Proof required evidence workflow" className={`mt-2 ${workspaceNative ? "bg-transparent" : "bg-white"} px-2 py-4 sm:mt-3 sm:px-5 sm:py-6 lg:px-8 lg:py-7`}>
        <div className="relative pl-8 sm:pl-10 lg:pl-12">
          <p className="mb-4 text-[10px] font-medium tracking-tight text-[#66737F]">Required documentation</p>
          {activeStep >= 0 ? item(0, "pb-5 sm:pb-6") : null}
          {activeStep >= 1 ? <><div className="ml-1 flex h-5 items-center text-[#B8C0C3] sm:ml-2"><ChevronDown className="h-4 w-4" strokeWidth={1.7} /></div>{item(1, "ml-4 border-l border-[#E4E8E9] pb-4 pl-5 sm:ml-7 sm:pb-5 sm:pl-7")}</> : null}
          {activeStep >= 2 ? <><div className="ml-10 flex h-5 items-center text-[#B8C0C3] sm:ml-16"><ChevronDown className="h-4 w-4" strokeWidth={1.7} /></div>{item(2, "ml-12 border-l border-[#E4E8E9] pb-4 pl-6 sm:ml-20 sm:pb-5 sm:pl-10")}</> : null}
          {activeStep >= 3 ? item(3, "ml-12 border-l border-[#E4E8E9] pb-4 pl-6 sm:ml-20 sm:pb-5 sm:pl-10") : null}
          {activeStep >= 4 ? item(4, "ml-12 border-l border-[#E4E8E9] pb-4 pl-6 sm:ml-20 sm:pb-5 sm:pl-10") : null}
          {activeStep >= 5 ? <><div className="ml-10 flex h-5 items-center text-[#B8C0C3] sm:ml-16"><ChevronDown className="h-4 w-4" strokeWidth={1.7} /></div>{item(5, "ml-12 border-l border-[#E4E8E9] pb-4 pl-6 sm:ml-20 sm:pb-5 sm:pl-10")}</> : null}
          {activeStep >= 6 ? item(6, "ml-12 border-l border-[#E4E8E9] pb-5 pl-6 text-[#A4AAAC] sm:ml-20 sm:pb-6 sm:pl-10") : null}
          {supportStage >= 1 ? <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.48 }} className="ml-8 border-l border-[#E4E8E9] pl-6 pb-5 sm:ml-12 sm:pl-10"><h4 className={heading}>What Margin already found</h4><p className="mt-2 max-w-[1120px] text-[12px] leading-5 text-[#747C80] sm:text-[15px] sm:leading-6">Margin connected the exposure across US, CA, UK, and DE marketplace activity, three operating entities, settlement periods, fulfillment records, and finance data.</p></motion.div> : null}
          {supportStage >= 2 ? <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.48 }} className="ml-8 flex items-start gap-2 text-[#A4AAAC] sm:ml-12"><span className="relative z-10 mt-0.5 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full border border-[#B9BFC1] bg-[#FBFCFC]" /><div><h4 className={heading}>Evidence context</h4><p className="mt-2 max-w-[1120px] text-[11px] leading-4 sm:text-[14px] sm:leading-5">The evidence record preserves source lineage, operating scope, policy basis, and financial responsibility across the recovery position.</p></div></motion.div> : null}
        </div>
      </section>
    </div>
  </motion.div>;
}

export function ProofRequiredVisual({ onComplete, demoMode = false, workspaceNative = false }: { onComplete?: () => void; demoMode?: boolean; workspaceNative?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [supportStage, setSupportStage] = useState<0 | 1 | 2>(0);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!demoMode || completedRef.current) return;
    if (reduceMotion) {
      setActiveStep(proofSteps.length);
      setSupportStage(2);
      completedRef.current = true;
      onCompleteRef.current?.();
      return;
    }
    setActiveStep(0);
    setSupportStage(0);
    const stepTimer = window.setInterval(() => {
      setActiveStep((current) => {
        if (current >= proofSteps.length) return current;
        return current + 1;
      });
    }, 720);
    const supportTimer = window.setTimeout(() => setSupportStage(1), proofSteps.length * 720 + 420);
    const contextTimer = window.setTimeout(() => setSupportStage(2), proofSteps.length * 720 + 1120);
    const completeTimer = window.setTimeout(() => {
      completedRef.current = true;
      onCompleteRef.current?.();
    }, proofSteps.length * 720 + 1680);
    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(supportTimer);
      window.clearTimeout(contextTimer);
      window.clearTimeout(completeTimer);
    };
  }, [demoMode, reduceMotion]);

  useEffect(() => {
    if (!reduceMotion || !onComplete || completedRef.current) return;
    const timer = window.setTimeout(() => setSupportStage(1), 2600);
    return () => window.clearTimeout(timer);
  }, [onComplete, reduceMotion]);

  const advanceStep = () => {
    if (reduceMotion || completedRef.current) return;
    if (activeStep >= proofSteps.length - 1) {
      setActiveStep(proofSteps.length);
      window.setTimeout(() => setSupportStage(1), 1200);
      return;
    }
    window.setTimeout(() => setActiveStep((current) => current + 1), 420);
  };

  const completeWhatMarginFound = () => setSupportStage(2);
  const completeEvidenceContext = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  if (demoMode) return <DemoProofWorkflow activeStep={activeStep} supportStage={supportStage} reduceMotion={Boolean(reduceMotion)} workspaceNative={workspaceNative} />;

  return (
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} aria-label="Proof required and evidence Margin will assemble" className="w-full px-0 py-5 sm:py-6">
      <div className="w-full overflow-hidden text-[#182026]">
        <div className="px-4 pb-2.5 pt-3 sm:px-6">
          <p className="text-[10px] text-[#8A99A5]">Proof required</p>
          <h2 className="mt-1 text-[17px] font-normal tracking-[-0.025em] sm:text-[20px]">Record evidence to collect</h2>
          <p className="mt-1 max-w-[610px] text-[10px] leading-4 tracking-tight text-[#6B7280]">{demoMode ? "Margin will test the connected operating record across the defined marketplace and entity scope before requesting any additional evidence." : <TypewriterText text="Margin will test the connected operating record across the defined marketplace and entity scope before requesting any additional evidence." />}</p>
        </div>
        <div className="bg-white px-4 py-2 sm:px-6"><p className="text-[10px] leading-4 tracking-tight text-[#66737F]">Review basis: <strong className="font-semibold text-[#182026]">Cross-marketplace entitlement and settlement reconciliation</strong> · Scope: <strong className="font-semibold text-[#182026]">US · CA · UK · DE · 3 entities · 8 reporting periods</strong></p></div>
        <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="px-4 py-3 sm:px-6">
            <div className="mb-3"><p className="mb-2 max-w-[560px] text-[10px] leading-4 tracking-tight text-[#98A5AE]">Settlement and entitlement review · 4 marketplaces · 3 entities · 8 reporting periods · REC-2026-0147 · Cross-marketplace recovery exposure</p><div className="flex flex-wrap gap-2"><span className="rounded-[10px] border-0 bg-[#EEF1F2] px-2 py-1 text-[10px] text-[#182026]">Cross-marketplace exposure</span><span className="rounded-[10px] border-0 bg-[#EEF1F2] px-2 py-1 text-[10px] font-medium text-[#182026]">Evidence under review</span></div></div>
            <p className="text-[10px] font-medium tracking-tight text-[#66737F]">Required documentation</p>
            <div className="mt-2 border-y border-[#E9E9EC] py-1">{proofSteps.map(({ label, text, highlights }, index) => <ProofStep key={label} label={label} text={text} highlights={highlights} index={index} demoMode={demoMode} status={reduceMotion || (demoMode && activeStep >= proofSteps.length) ? "done" : index < activeStep ? "done" : index === activeStep ? "active" : "pending"} onComplete={index === activeStep ? advanceStep : undefined} />)}</div>
            {supportStage >= 1 ? <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }} className="mt-3 pt-3"><p className="text-[10px] font-medium tracking-tight text-[#66737F]">What Margin already found</p><p className="mt-1 text-[11px] leading-5 text-[#4D5B66]">{demoMode ? "Margin connected the exposure across US, CA, UK, and DE marketplace activity, three operating entities, settlement periods, fulfillment records, and finance data." : <TypewriterText text="Margin connected the exposure across US, CA, UK, and DE marketplace activity, three operating entities, settlement periods, fulfillment records, and finance data." onComplete={completeWhatMarginFound} />}</p></motion.div> : null}
          </div>
          <div className="px-4 py-3 sm:px-6">{supportStage >= 2 ? <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}><p className="text-[10px] font-medium tracking-tight text-[#66737F]">Evidence context</p><p className="mt-2 text-[11px] leading-5 text-[#4D5B66]">{demoMode ? "The evidence record preserves source lineage, operating scope, policy basis, and financial responsibility across the recovery position." : <TypewriterText text="The evidence record preserves source lineage, operating scope, policy basis, and financial responsibility across the recovery position." onComplete={completeEvidenceContext} />}</p></motion.div> : null}</div>
        </div>
      </div>
    </motion.section>
  );
}
