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

function SceneHeader({ ready, reducedMotion }: { ready: boolean; reducedMotion: boolean }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-[#969797]">Final decision</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">The right next step</h1>
        </div>
        <motion.div
          animate={ready ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {ready ? "Position established" : "Recording the position"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[790px] text-[12px] leading-5 text-[#77797A]">Once the position is established, the next commercial decision becomes smaller, clearer, and justified by what the evidence actually requires.</p>
    </div>
  );
}

function PositionSummary({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[8px] border border-[#CBDCE7] bg-white px-5 py-5 sm:px-6"
    >
      <div className="flex items-start gap-3 border-b border-[#E7EDF0] pb-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF5FA] text-[#4D7894]"><FileCheck2 className="h-[17px] w-[17px]" strokeWidth={1.7} /></div>
        <div>
          <p className="text-[11px] text-[#648094]">Final position</p>
          <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#222526]">Financial position established</h2>
        </div>
      </div>
      <div className="mt-2">
        {positionRows.map(([label, value], index) => (
          <motion.div
            key={label}
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.07 }}
            className="flex items-center justify-between gap-4 border-b border-[#EDF0F0] py-3 last:border-b-0"
          >
            <span className="text-[11px] text-[#77797A]">{label}</span>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-tight text-[#45684E]"><Check className="h-3.5 w-3.5" strokeWidth={2} />{value}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 border-t border-[#DCEBDF] bg-[#F8FCF9] px-4 py-3.5">
        <p className="text-[10px] text-[#5E8068]">Recorded conclusion</p>
        <p className="mt-1 text-[13px] font-semibold leading-5 tracking-tight text-[#45684E]">The evidence supports a defined position with unresolved items visible and the next move assigned.</p>
      </div>
    </motion.section>
  );
}

function DecisionPanel({ visible, started, onStart, standardOpen, onToggleStandard, reducedMotion }: { visible: boolean; started: boolean; onStart: () => void; standardOpen: boolean; onToggleStandard: () => void; reducedMotion: boolean }) {
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[8px] border border-[#DADBE8] bg-[#FAFAFF] px-5 py-5 sm:px-6"
    >
      <div className="flex items-start gap-3 border-b border-[#E5E5F1] pb-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF0FF] text-[#5A61B9]"><ArrowRight className="h-[17px] w-[17px]" strokeWidth={1.8} /></div>
        <div>
          <p className="text-[11px] text-[#777BAE]">A bounded next step</p>
          <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#424A92]">Start with one financial question</h2>
        </div>
      </div>
      <p className="mt-4 text-[13px] leading-6 tracking-tight text-[#5D6087]">Bring one account, one period, and one evidence boundary. Margin will establish what happened, what the records support, what remains unresolved, and whether further work is justified.</p>
      <div className="mt-5 space-y-2.5">
        <button type="button" onClick={onStart} aria-pressed={started} className={`flex w-full items-center justify-between rounded-[7px] border px-4 py-3 text-left text-[12px] font-medium tracking-tight transition-colors ${started ? "border-[#CFE3D5] bg-[#F8FCF9] text-[#45684E]" : "border-[#18191A] bg-[#18191A] text-white hover:bg-[#303233]"}`}>
          <span className="inline-flex items-center gap-2">{started ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : null}Start a Financial Position Review</span>
          {!started ? <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} /> : null}
        </button>
        <button type="button" onClick={onToggleStandard} aria-expanded={standardOpen} className="flex w-full items-center justify-between rounded-[7px] border border-[#DADBE8] bg-white px-4 py-3 text-left text-[12px] font-medium tracking-tight text-[#5A61B9]">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} />View the evidence standard</span>
          <motion.span animate={{ rotate: standardOpen ? 180 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }}><ChevronDown className="h-3.5 w-3.5" strokeWidth={1.8} /></motion.span>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {standardOpen ? (
          <motion.div initial={reducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }} className="overflow-hidden">
            <div className="mt-4 border-t border-[#E5E5F1] pt-4 text-[11px] leading-5 text-[#6A6E96]">A position is established from a defined question, a visible evidence boundary, connected source records, explicit ownership, and a recorded closure condition. It is not inferred from an approval label alone.</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {started ? (
          <motion.p initial={reducedMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 border-t border-[#DCEBDF] pt-4 text-[11px] text-[#587361]">A bounded review is ready to be scoped. No open-ended scan or platform handoff is implied.</motion.p>
        ) : null}
      </AnimatePresence>
    </motion.section>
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
    if (reducedMotion) {
      setStage(3);
      return;
    }
    setStage(0);
    const timers = [window.setTimeout(() => setStage(1), 700), window.setTimeout(() => setStage(2), 1450), window.setTimeout(() => setStage(3), 2200)];
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={10} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <SceneHeader ready={stage >= 3} reducedMotion={reducedMotion} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-[#E4E4E4] bg-white px-4 py-3 text-[11px] text-[#686A6B]">
              <span className="font-medium text-[#343637]">{flow.caseFile.title}</span>
              <span>Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong></span>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
              <PositionSummary visible={stage >= 1} reducedMotion={reducedMotion} />
              <DecisionPanel visible={stage >= 2} started={started} onStart={() => setStarted(true)} standardOpen={standardOpen} onToggleStandard={() => setStandardOpen((current) => !current)} reducedMotion={reducedMotion} />
            </div>
            <AnimatePresence>
              {stage >= 3 ? (
                <motion.p initial={reducedMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.2 }} className="mt-6 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The next decision is smaller because the position is established first.</motion.p>
              ) : null}
            </AnimatePresence>
            {embedded ? (
              <SceneCursorTarget
                scene={10}
                label="Start the bounded financial position review"
                completeLabel="Bounded financial position review started"
                onCommit={() => {
                  setStage(3);
                  setStarted(true);
                  flow.startNextStep();
                }}
              />
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
