import { Check, Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { ProofRequiredVisual } from "@/components/landing/ProofRequiredVisual";
import { ArtifactAnalysisStage, EvidenceIntakeStage, EvidenceMatchStage, EvidenceRegisterStage } from "@/pages/DuplicatePipelinePreview";

type EvidenceNode = {
  title: string;
  detail: string;
  source: string;
};

const evidenceChain: EvidenceNode[] = [
  { title: "Inventory event", detail: "18 units not reflected in receiving", source: "Inventory movement record" },
  { title: "Shipment / receiving record", detail: "Inbound shipment receiving gap", source: "Shipment receiving record" },
  { title: "Amazon case", detail: "Case 1842", source: "Amazon case history" },
  { title: "Provider report", detail: "Recovered", source: "Provider recovery report" },
  { title: "Amazon response", detail: "Approved amount: $8,400", source: "Amazon response record" },
  { title: "Settlement line", detail: "Settlement amount: $6,900", source: "Settlement transaction" },
  { title: "Payout", detail: "Paid through marketplace payout", source: "Payout record" },
  { title: "Reversal / offset check", detail: "Later offset: $1,500", source: "Offset review" },
  { title: "Ledger treatment", detail: "Ledger posting: $8,400", source: "Accounting ledger" },
];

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

function CaseHeader({ revealedCount, reducedMotion, title, reportedAmount, embedded, onProofRequired, proofVisible, postProofStage }: { revealedCount: number; reducedMotion: boolean; title: string; reportedAmount: number; embedded: boolean; onProofRequired: () => void; proofVisible: boolean; postProofStage: "idle" | "intake" | "register" | "reconciliation" | "determination" }) {
  const complete = revealedCount >= evidenceChain.length;

  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-[#969797]">Evidence / Evidence chain reconstruction</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Evidence chain reconstruction</h1>
          <p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{title}</p>
        </div>
        <div className="rounded-[7px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-2 text-right">
          <p className="text-[10px] text-[#78868D]">Provider-reported recovery</p>
          <p className="mt-0.5 text-[16px] font-semibold tracking-tight text-[#315F89]">${reportedAmount.toLocaleString("en-US")}</p>
        </div>
        <motion.div
          animate={complete ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {embedded ? "9 records mapped" : complete ? "Chain reconstructed" : `Reconstructing ${revealedCount} of ${evidenceChain.length}`}
        </motion.div>
        {embedded && !proofVisible && postProofStage === "idle" ? <button type="button" data-demo-target="proof-required" onClick={onProofRequired} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#303233]">Proof required</button> : null}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[700px] text-[12px] leading-5 text-[#77797A]">Margin is connecting one reimbursement item from the original operational event through its financial treatment.</p>
        <p className="text-[11px] font-semibold tracking-tight text-[#315F89]">Case-level reported recovery: ${reportedAmount.toLocaleString("en-US")}</p>
      </div>
    </div>
  );
}

function SelectedItem() {
  return (
    <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
      <div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#0B74DE]" />
          <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Selected reimbursement item</h2>
        </div>
        <span className="text-[11px] text-[#969797]">Case 1842</span>
      </div>
      <div className="space-y-3">
        <div>
          <p className="text-[11px] text-[#969797]">Subject</p>
          <p className="mt-1 text-[13px] font-medium tracking-tight text-[#222425]">FBA inventory reimbursement — Q1</p>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-[#EEEEEE] pt-3">
          <div>
            <p className="text-[11px] text-[#969797]">Provider status</p>
            <p className="mt-1 text-[12px] font-medium tracking-tight text-[#3F6B4E]">Recovered</p>
          </div>
          <div>
            <p className="text-[11px] text-[#969797]">Approved amount</p>
            <p className="mt-1 text-[12px] font-medium tracking-tight text-[#222425]">$8,400</p>
          </div>
          <div className="col-span-2 border-t border-[#EEEEEE] pt-3">
            <p className="text-[11px] text-[#969797]">Item state</p>
            <p className="mt-1 text-[12px] font-medium tracking-tight text-[#315F89]">Under examination</p>
          </div>
        </div>
        <div className="border-t border-[#EEEEEE] pt-3">
          <p className="text-[11px] text-[#969797]">Case-level reported recovery</p>
          <p className="mt-1 text-[12px] font-medium tracking-tight text-[#222425]">$42,800</p>
        </div>
        <p className="border-t border-[#EEEEEE] pt-3 text-[11px] leading-4 text-[#77797A]">One item selected from the reported recovery.</p>
      </div>
    </section>
  );
}

function EvidenceNodeCard({ node, index, revealedCount, reducedMotion }: { node: EvidenceNode; index: number; revealedCount: number; reducedMotion: boolean }) {
  const visible = index < revealedCount;
  const active = index === revealedCount - 1;
  const settled = revealedCount >= evidenceChain.length;

  return (
    <div className="relative pl-8 sm:pl-10">
      <div className="absolute left-[8px] top-0 flex h-4 w-4 items-center justify-center rounded-full border bg-white sm:left-[11px]">
        <motion.span
          animate={{ backgroundColor: visible ? active && !settled ? "#0B74DE" : "#3F6B4E" : "#D9D9D9", scale: visible ? 1 : 0.75 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="h-1.5 w-1.5 rounded-full"
        />
      </div>
      <AnimatePresence initial={!reducedMotion}>
        {visible ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-[7px] border px-4 py-3 ${active && !settled ? "border-[#BBD8F2] bg-[#F8FBFE]" : "border-[#E2E2E2] bg-white"}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[12px] font-semibold tracking-tight text-[#222425]"><span className="mr-1.5 text-[#969797]">{String(index + 1).padStart(2, "0")}</span>{node.title}</h3>
              <span className="text-[10px] text-[#969797]">{node.source}</span>
            </div>
            <p className="mt-1 text-[12px] leading-5 text-[#595B5C]">{node.detail}</p>
            <p className={`mt-2 text-[10px] font-semibold tracking-tight ${index >= 7 ? "text-[#A06B3E]" : "text-[#3F6B4E]"}`}>State: {index >= 7 ? "Requires interpretation" : "Connected"}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function EvidenceChain({ revealedCount, reducedMotion }: { revealedCount: number; reducedMotion: boolean }) {
  return (
    <section className="rounded-[8px] border border-[#DEDEDE] bg-[#FCFCFC] px-5 py-5 sm:px-6">
      <div className="mb-5 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
        <div>
          <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Connected evidence</h2>
          <p className="mt-1 text-[11px] text-[#969797]">Each record is linked to the next before a result is stated.</p>
        </div>
        <span className="text-[11px] text-[#969797]">9 records</span>
      </div>
      <div className="relative space-y-3">
        <div className="absolute bottom-4 left-[15px] top-1 w-px bg-[#D9E1E7] sm:left-[18px]" />
        {evidenceChain.map((node, index) => (
          <EvidenceNodeCard key={node.title} node={node} index={index} revealedCount={revealedCount} reducedMotion={reducedMotion} />
        ))}
      </div>
    </section>
  );
}

function ResultPanel({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#CFE3D5] bg-[#F8FBF8] px-5 py-5 sm:px-6"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#DCEBDF] pb-4">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#3F6B4E]" strokeWidth={2} />
              <h2 className="text-[14px] font-semibold tracking-tight text-[#2F553C]">Reconciliation signal</h2>
            </div>
            <span className="text-[11px] text-[#587361]">Connected evidence</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#DCEBDF] pb-3"><span className="text-[12px] text-[#587361]">Approved amount</span><span className="text-[15px] font-semibold tracking-tight text-[#2F553C]">$8,400</span></div>
            <div className="flex items-center justify-between border-b border-[#DCEBDF] pb-3"><span className="text-[12px] text-[#587361]">Settlement amount</span><span className="text-[15px] font-semibold tracking-tight text-[#2F553C]">$6,900</span></div>
            <div className="flex items-center justify-between border-b border-[#DCEBDF] pb-3"><span className="text-[12px] text-[#587361]">Later offset</span><span className="text-[15px] font-semibold tracking-tight text-[#9A5B5B]">$1,500</span></div>
            <div className="flex items-center justify-between border-b border-[#DCEBDF] pb-3"><span className="text-[12px] text-[#587361]">Ledger posting</span><span className="text-[15px] font-semibold tracking-tight text-[#2F553C]">$8,400</span></div>
            <div className="pt-1"><p className="text-[11px] text-[#587361]">Conclusion</p><p className="mt-1 text-[12px] leading-5 font-semibold tracking-tight text-[#2F553C]">Approval, settlement, payout, reversal check, and ledger treatment are connected; classification is still required before the case can be closed.</p><p className="mt-2 text-[11px] leading-5 text-[#587361]">The $8,400 approved amount resolves to $6,900 in settlement plus a later $1,500 offset. This is evidence for the state decision—not proof that the full provider-reported $42,800 was paid.</p></div>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

export default function DemoSceneThree({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const { caseFile } = useDemoFlow();
  const [revealedCount, setRevealedCount] = useState(embedded ? 1 : reducedMotion ? evidenceChain.length : 0);
  const [proofVisible, setProofVisible] = useState(false);
  const [proofComplete, setProofComplete] = useState(false);
  const [determinationComplete, setDeterminationComplete] = useState(false);
  const [postProofStage, setPostProofStage] = useState<"idle" | "intake" | "register" | "reconciliation" | "determination">("idle");

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) {
      setRevealedCount(evidenceChain.length);
      return;
    }

    setRevealedCount(0);
    const timers = evidenceChain.map((_, index) => window.setTimeout(() => setRevealedCount(index + 1), 700 + index * 720));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const resultVisible = revealedCount >= evidenceChain.length;

  useEffect(() => {
    if (postProofStage === "intake") {
      const timer = window.setTimeout(() => setPostProofStage("register"), 6800);
      return () => window.clearTimeout(timer);
    }
    if (postProofStage === "register") {
      const timer = window.setTimeout(() => setPostProofStage("reconciliation"), 4200);
      return () => window.clearTimeout(timer);
    }
    if (postProofStage === "reconciliation") {
      const timer = window.setTimeout(() => setPostProofStage("determination"), 7600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [postProofStage]);

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={3} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <CaseHeader revealedCount={revealedCount} reducedMotion={reducedMotion} title={caseFile.title} reportedAmount={caseFile.reportedAmount} embedded={embedded} proofVisible={proofVisible} postProofStage={postProofStage} onProofRequired={() => { setProofVisible(true); setProofComplete(false); }} />
            {postProofStage !== "idle" ? <>{postProofStage === "intake" ? <EvidenceIntakeStage stage="documents" /> : postProofStage === "register" ? <EvidenceRegisterStage /> : postProofStage === "reconciliation" ? <EvidenceMatchStage /> : <><ArtifactAnalysisStage onComplete={() => setDeterminationComplete(true)} />{determinationComplete ? <div className="mt-5 flex justify-end border-t border-[#E4E4E4] pt-5"><button type="button" data-demo-target="evidence-continue" onClick={() => { setDeterminationComplete(false); setProofVisible(false); setProofComplete(false); setPostProofStage("idle"); }} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]">Continue</button></div> : null}</>}</> : proofVisible ? <><ProofRequiredVisual demoMode workspaceNative onComplete={() => setProofComplete(true)} />{proofComplete ? <div className="mt-5 flex justify-end border-t border-[#E4E4E4] pt-5"><button type="button" data-demo-target="proof-collect" onClick={() => { setProofVisible(false); setProofComplete(false); setDeterminationComplete(false); setPostProofStage("intake"); }} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]">Collect</button></div> : null}</> : <><div className="mt-5 grid gap-5 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.45fr)]">
              <div className="space-y-5">
                <SelectedItem />
                <ResultPanel visible={embedded || resultVisible} reducedMotion={reducedMotion} />
              </div>
              <EvidenceChain revealedCount={revealedCount} reducedMotion={reducedMotion} />
            </div>
            {embedded ? (
              <><div className="mt-5 flex flex-wrap items-center justify-end gap-2">{revealedCount < evidenceChain.length ? <button type="button" data-demo-target="evidence-record-next" onClick={() => setRevealedCount((count) => Math.min(count + 1, evidenceChain.length))} className="inline-flex items-center gap-2 rounded-[7px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-2 text-[11px] font-semibold tracking-tight text-[#315F89]"><MousePointer2 className="h-3.5 w-3.5" />Connect next evidence record</button> : null}</div><SceneCursorTarget scene={3} targetId="evidence-chain" label="Connect nine evidence records" completeLabel="Evidence chain connected" onCommit={() => setRevealedCount(evidenceChain.length)} /></>
            ) : null}
            <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">A number becomes useful when its trail is connected.</p></>}
          </div>
        </div>
      </section>
    </main>
  );
}
