import { Check, Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { ProofRequiredVisual } from "@/components/landing/ProofRequiredVisual";
import { ArtifactAnalysisStage, EvidenceIntakeStage, EvidenceMatchStage, EvidenceRegisterStage } from "@/pages/DuplicatePipelinePreview";
import Trail from "./Trail";

type EvidenceNode = {
  title: string;
  detail: string;
  source: string;
};

function waitFor(duration: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, duration));
}

async function zoomSceneTarget(viewport: HTMLElement, camera: HTMLDivElement, selector: string, scale: number, setScale: (value: number) => void, setOrigin: (value: string) => void) {
  const target = viewport.querySelector<HTMLElement>(selector);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  await waitFor(650);
  const frame = camera.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const view = viewport.getBoundingClientRect();
  const targetX = rect.left + rect.width / 2 - frame.left;
  const targetY = rect.top + rect.height / 2 - frame.top;
  const centerX = view.left + viewport.clientWidth / 2 - frame.left;
  const centerY = view.top + viewport.clientHeight * 0.42 - frame.top;
  const originX = (scale * targetX - centerX) / (scale - 1);
  const originY = (scale * targetY - centerY) / (scale - 1);
  setOrigin(`${(originX / frame.width) * 100}% ${(originY / frame.height) * 100}%`);
  setScale(scale);
  await waitFor(850);
  return true;
}

async function tapSceneTarget(viewport: HTMLElement, selector: string, setCursor: (position: { left: number; top: number; key: number } | null) => void, key: number) {
  const target = viewport.querySelector<HTMLButtonElement>(selector);
  if (!target || target.disabled) return false;
  const rect = target.getBoundingClientRect();
  setCursor({ left: rect.left + rect.width * 0.58, top: rect.top + rect.height * 0.55, key });
  await waitFor(650);
  if (!target.isConnected || target.disabled) return false;
  target.click();
  await waitFor(350);
  setCursor(null);
  return true;
}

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
        <div data-scene3-focus="header">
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

function ReconciliationNarrative({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return <AnimatePresence>
    {visible ? <motion.section initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
      <p className="text-[12px] leading-6 tracking-tight text-[#595B5C] sm:text-[13px] sm:leading-7"><span className="font-semibold text-[#18191A]">Selected reimbursement item</span> — Case 1842. <span className="font-medium text-[#77797A]">Subject:</span> FBA inventory reimbursement — Q1. <span className="font-medium text-[#77797A]">Provider status:</span> Recovered. <span className="font-medium text-[#77797A]">Approved amount:</span> $8,400. <span className="font-medium text-[#77797A]">Item state:</span> Under examination. <span className="font-medium text-[#77797A]">Case-level reported recovery:</span> $42,800. One item selected from the reported recovery. <span className="font-semibold text-[#2F553C]">Reconciliation signal</span> — Connected evidence: the approved amount is $8,400, the settlement amount is $6,900, the later offset is $1,500, and the ledger posting is $8,400. <span className="font-medium text-[#587361]">Conclusion:</span> Approval, settlement, payout, reversal check, and ledger treatment are connected; classification is still required before the case can be closed. The $8,400 approved amount resolves to $6,900 in settlement plus a later $1,500 offset. This is evidence for the state decision—not proof that the full provider-reported $42,800 was paid.</p>
    </motion.section> : null}
  </AnimatePresence>;
}

function EvidenceNodeCard({ node, index, revealedCount, reducedMotion }: { node: EvidenceNode; index: number; revealedCount: number; reducedMotion: boolean }) {
  const visible = index < revealedCount;

  return (
    <div className="relative pl-5 sm:pl-6">
      {index < evidenceChain.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
      <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
      <AnimatePresence initial={!reducedMotion}>
        {visible ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "Opening record establishes the operational event under review." : `Linked after ${evidenceChain[index - 1].title} · ${evidenceChain[index - 1].source}`}</p>
            <div className="flex items-start gap-3 px-3 py-3 sm:px-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] bg-[#EEF3F5] text-[#4F8067]"><Check className="h-3.5 w-3.5" strokeWidth={2.6} /></div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="min-w-0 text-[11px] font-semibold tracking-tight text-[#36404A]"><span className="mr-1.5 text-[#9AA7B0]">{String(index + 1).padStart(2, "0")}</span>{node.title}</h3>
                  <span className={`shrink-0 text-[10px] font-semibold tracking-tight ${index >= 7 ? "text-[#A06B3E]" : "text-[#4F8067]"}`}>State: {index >= 7 ? "Requires interpretation" : "Connected"}</span>
                </div>
                <p className="mt-1 text-[11px] leading-4 tracking-tight text-[#66737F]">{node.detail}</p>
                <p className="mt-1 text-[10px] tracking-tight text-[#9AA7B0]">{node.source}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function EvidenceChain({ revealedCount, reducedMotion }: { revealedCount: number; reducedMotion: boolean }) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
        <div>
          <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Connected evidence</h2>
          <p className="mt-1 text-[11px] text-[#969797]">Each record is linked to the next before a result is stated.</p>
        </div>
        <span className="text-[11px] font-medium text-[#9AA7B0]">{evidenceChain.length} records linked</span><div className="h-px flex-1 bg-[#DCE8EE]" />
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6">
        {evidenceChain.map((node, index) => (
          <EvidenceNodeCard key={node.title} node={node} index={index} revealedCount={revealedCount} reducedMotion={reducedMotion} />
        ))}
      </div>
    </section>
  );
}

function EvidenceTrailPrelude({ title, reportedAmount, onContinue, ready }: { title: string; reportedAmount: number; onContinue: () => void; ready: boolean }) {
  return <motion.section data-scene3-focus="trail-map" key="trail-prelude" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mx-auto w-full max-w-[1120px]">
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E4] pb-4"><div><p className="text-[11px] text-[#969797]">Evidence / Event trail</p><h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">A number becomes useful when its trail is connected.</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{title}</p></div><div className="rounded-[7px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-2 text-right"><p className="text-[10px] text-[#78868D]">Provider-reported recovery</p><p className="mt-0.5 text-[16px] font-semibold tracking-tight text-[#315F89]">${reportedAmount.toLocaleString("en-US")}</p></div></div>
    <p className="mt-4 max-w-[760px] text-[12px] leading-5 text-[#77797A]">Margin connects the operational event to the financial records that establish what happened to the reported recovery.</p>
    <Trail />
    {ready && <div className="mt-4 flex justify-end border-t border-[#E4E4E4] pt-4"><button type="button" data-demo-target="trail-prelude-continue" onClick={onContinue} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]">Continue to evidence chain</button></div>}
  </motion.section>;
}

export default function DemoSceneThree({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const { caseFile } = flow;
  const viewportRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(embedded ? 0 : reducedMotion ? evidenceChain.length : 0);
  const [proofVisible, setProofVisible] = useState(false);
  const [proofComplete, setProofComplete] = useState(false);
  const [determinationComplete, setDeterminationComplete] = useState(false);
  const [postProofStage, setPostProofStage] = useState<"idle" | "intake" | "register" | "reconciliation" | "determination">("idle");
  const [trailPreludeVisible, setTrailPreludeVisible] = useState(false);
  const [trailPreludeReady, setTrailPreludeReady] = useState(false);
  const [evidencePhaseStarted, setEvidencePhaseStarted] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState("50% 0%");
  const [cursor, setCursor] = useState<{ left: number; top: number; key: number } | null>(null);
  const cursorKey = useRef(0);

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

  useEffect(() => {
    if (!embedded) return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    const sequence = async () => {
      await waitFor(350);
      await zoomSceneTarget(viewport, camera, '[data-scene3-focus="header"]', 2.5, setZoomScale, setZoomOrigin);
      await waitFor(1500);
      if (cancelled) return;
      setZoomScale(1);
      await waitFor(700);
      await zoomSceneTarget(viewport, camera, '[data-demo-target="proof-required"]', 2.8, setZoomScale, setZoomOrigin);
      if (cancelled) return;
      await tapSceneTarget(viewport, '[data-demo-target="proof-required"]', setCursor, ++cursorKey.current);
      setZoomScale(1);
    };
    void sequence();
    return () => { cancelled = true; };
  }, [embedded]);

  useEffect(() => {
    if (!embedded || !proofVisible || proofComplete) return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    void zoomSceneTarget(viewport, camera, '[data-scene3-focus="proof-content"]', 2.05, setZoomScale, setZoomOrigin);
    const scrollTimer = window.setInterval(() => { viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" }); }, 700);
    return () => { cancelled = true; window.clearInterval(scrollTimer); if (cancelled) setZoomScale(1); };
  }, [embedded, proofComplete, proofVisible]);

  useEffect(() => {
    if (!embedded || !proofComplete || postProofStage !== "idle") return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    const sequence = async () => {
      setZoomScale(1);
      await waitFor(500);
      await zoomSceneTarget(viewport, camera, '[data-demo-target="proof-collect"]', 2.8, setZoomScale, setZoomOrigin);
      if (cancelled) return;
      await tapSceneTarget(viewport, '[data-demo-target="proof-collect"]', setCursor, ++cursorKey.current);
      setZoomScale(1);
    };
    void sequence();
    return () => { cancelled = true; };
  }, [embedded, postProofStage, proofComplete]);

  useEffect(() => {
    if (!embedded || postProofStage !== "determination" || !determinationComplete) return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    const sequence = async () => {
      await waitFor(450);
      await zoomSceneTarget(viewport, camera, '[data-demo-target="evidence-continue"]', 2.8, setZoomScale, setZoomOrigin);
      if (cancelled) return;
      await tapSceneTarget(viewport, '[data-demo-target="evidence-continue"]', setCursor, ++cursorKey.current);
      setZoomScale(1);
    };
    void sequence();
    return () => { cancelled = true; };
  }, [determinationComplete, embedded, postProofStage]);

  useEffect(() => {
    if (!embedded || !trailPreludeVisible) return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    const sequence = async () => {
      await zoomSceneTarget(viewport, camera, '[data-scene3-focus="trail-map"]', 1.55, setZoomScale, setZoomOrigin);
      await waitFor(3200);
      if (cancelled) return;
      setZoomScale(1);
      setTrailPreludeReady(true);
      await waitFor(500);
      await zoomSceneTarget(viewport, camera, '[data-demo-target="trail-prelude-continue"]', 2.8, setZoomScale, setZoomOrigin);
      if (cancelled) return;
      await tapSceneTarget(viewport, '[data-demo-target="trail-prelude-continue"]', setCursor, ++cursorKey.current);
      setZoomScale(1);
      setEvidencePhaseStarted(true);
    };
    void sequence();
    return () => { cancelled = true; };
  }, [embedded, trailPreludeVisible]);

  useEffect(() => {
    if (!embedded || !evidencePhaseStarted) return;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    if (!viewport || !camera) return;
    let cancelled = false;
    const sequence = async () => {
      setRevealedCount(0);
      await waitFor(350);
      for (let count = 1; count <= evidenceChain.length; count += 1) {
        if (cancelled) return;
        setRevealedCount(count);
        await waitFor(650);
        viewport.scrollTop = viewport.scrollHeight;
      }
      await waitFor(500);
      await zoomSceneTarget(viewport, camera, '[data-demo-target="evidence-chain"]', 2.8, setZoomScale, setZoomOrigin);
      if (cancelled) return;
      await tapSceneTarget(viewport, '[data-demo-target="evidence-chain"]', setCursor, ++cursorKey.current);
      setZoomScale(1);
    };
    void sequence();
    return () => { cancelled = true; };
  }, [embedded, evidencePhaseStarted]);

  return (
    <main className={embedded ? "relative h-full min-h-0 w-full overflow-hidden bg-white text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-white" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={3} />}
        <div ref={viewportRef} className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-white px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <motion.div ref={cameraRef} animate={{ scale: embedded ? zoomScale : 1 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: zoomOrigin }} className="mx-auto w-full max-w-[1120px]">
            {trailPreludeVisible ? <EvidenceTrailPrelude title={caseFile.title} reportedAmount={caseFile.reportedAmount} ready={trailPreludeReady} onContinue={() => { setTrailPreludeVisible(false); setTrailPreludeReady(false); }} /> : <>
            <CaseHeader revealedCount={revealedCount} reducedMotion={reducedMotion} title={caseFile.title} reportedAmount={caseFile.reportedAmount} embedded={embedded} proofVisible={proofVisible} postProofStage={postProofStage} onProofRequired={() => { setProofVisible(true); setProofComplete(false); }} />
            {postProofStage !== "idle" ? <>{postProofStage === "intake" ? <EvidenceIntakeStage stage="documents" /> : postProofStage === "register" ? <EvidenceRegisterStage /> : postProofStage === "reconciliation" ? <EvidenceMatchStage /> : <><ArtifactAnalysisStage onComplete={() => setDeterminationComplete(true)} />{determinationComplete ? <div className="mt-5 flex justify-end border-t border-[#E4E4E4] pt-5"><button type="button" data-demo-target="evidence-continue" onClick={() => { setDeterminationComplete(false); setProofVisible(false); setProofComplete(false); setPostProofStage("idle"); setTrailPreludeVisible(true); setTrailPreludeReady(false); }} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]">Continue</button></div> : null}</>}</> : proofVisible ? <><div data-scene3-focus="proof-content"><ProofRequiredVisual demoMode workspaceNative onComplete={() => setProofComplete(true)} /></div>{proofComplete ? <div className="mt-5 flex justify-end border-t border-[#E4E4E4] pt-5"><button type="button" data-demo-target="proof-collect" onClick={() => { setProofVisible(false); setProofComplete(false); setDeterminationComplete(false); setPostProofStage("intake"); }} className="inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]">Collect</button></div> : null}</> : <><div className="mt-5 space-y-5">
              <ReconciliationNarrative visible={embedded || resultVisible} reducedMotion={reducedMotion} />
              <EvidenceChain revealedCount={revealedCount} reducedMotion={reducedMotion} />
            </div>
            {embedded ? (
              <SceneCursorTarget scene={3} targetId="evidence-chain" label="Connect nine evidence records" completeLabel="Evidence chain connected" onCommit={() => setRevealedCount(evidenceChain.length)} />
            ) : null}
            </>}
            </>}
          </motion.div>
        </div>
        <AnimatePresence>{cursor ? <motion.div key={cursor.key} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.22 }} style={{ position: "fixed", left: cursor.left, top: cursor.top, zIndex: 100, pointerEvents: "none" }} aria-hidden="true"><MousePointer2 className="h-7 w-7 fill-white text-[#18191A] drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" /><motion.span className="absolute -left-1 -top-1 h-5 w-5 rounded-full border-2 border-[#0B74DE]" animate={{ scale: [0.6, 1.25, 0.9], opacity: [0.75, 0.15, 0] }} transition={{ duration: 0.65, repeat: Infinity }} /></motion.div> : null}</AnimatePresence>
      </section>
    </main>
  );
}
