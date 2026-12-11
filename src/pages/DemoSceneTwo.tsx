import { BookOpen, Check, Mail, MousePointer2, Search, Store, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { EvidenceReviewOnly } from "@/pages/EvidenceRequired";

const scopeRows = [
  ["Seller account", "Account A"],
  ["Marketplace", "Amazon US"],
  ["Entity", "Avenrow Commerce Group"],
  ["ASIN", "B0MARGIN42"],
  ["Provider case", "1842"],
  ["Period", "January 1–March 31"],
  ["Mode", "Read-only"],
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

function ScopeRow({ label, value, emphasized = false }: { label: string; value: string; emphasized?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(112px,0.7fr)_minmax(0,1.3fr)] gap-4 border-b border-[#EEEEEE] py-3 last:border-b-0 sm:grid-cols-[180px_minmax(0,1fr)]">
      <span className="text-[12px] text-[#77797A]">{label}</span>
      <span className={`text-[12px] tracking-tight ${emphasized ? "font-semibold text-[#315F89]" : "font-medium text-[#222425]"}`}>{value}</span>
    </div>
  );
}

function EvidenceLedger() {
  return (
    <aside className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
      <div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
        <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence boundary</h2>
        <span className="text-[11px] text-[#969797]">Read-only</span>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-[6px] border border-[#E7E7E7] bg-[#FCFCFC] px-3 py-3">
          <span className="text-[12px] text-[#77797A]">Required records</span>
          <span className="text-[14px] font-semibold tracking-tight text-[#222425]">6</span>
        </div>
        <div className="flex items-center justify-between rounded-[6px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-3">
          <span className="flex items-center gap-2 text-[12px] text-[#526F83]"><Check className="h-3.5 w-3.5" strokeWidth={2} />Available to examine</span>
          <span className="text-[14px] font-semibold tracking-tight text-[#315F89]">5</span>
        </div>
        <div className="rounded-[6px] border border-[#E8D8D8] bg-[#FCF8F8] px-3 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-[12px] text-[#8C5F5F]"><X className="h-3.5 w-3.5" strokeWidth={2} />Not yet established</span>
            <span className="text-[14px] font-semibold tracking-tight text-[#9A5B5B]">1</span>
          </div>
          <p className="mt-2 border-t border-[#EEDDDD] pt-2 text-[11px] leading-4 text-[#8C5F5F]">Payout detail for one settlement period</p>
        </div>
      </div>
      <div className="mt-5 border-t border-[#EEEEEE] pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-tight text-[#969797]">Conclusion boundary</p>
        <p className="mt-1 text-[12px] font-medium tracking-tight text-[#4D4F50]">A complete reimbursement position is not yet established from the evidence reviewed.</p>
      </div>
    </aside>
  );
}

function ReviewRules() {
  const rules = [
    ["Read-only access", "Margin examines the available records without changing source systems."],
    ["Evidence before conclusion", "A reported amount is not treated as established until supporting records connect it."],
    ["Missing records remain visible", "Evidence gaps are carried forward rather than hidden inside a final number."],
  ];

  return (
    <section className="mt-5 rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-7">
      <div className="mb-2 flex items-center gap-2 border-b border-[#EEEEEE] pb-4">
        <BookOpen className="h-4 w-4 text-[#315F89]" strokeWidth={1.7} />
        <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Review rules</h2>
      </div>
      <div className="divide-y divide-[#EEEEEE]">
        {rules.map(([title, description]) => (
          <div key={title} className="grid gap-1 py-3 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-5">
            <p className="text-[11px] font-semibold tracking-tight text-[#3E596C]">{title}</p>
            <p className="text-[11px] leading-5 text-[#666869]">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CurrentInfoBoundary({ caseFile, onContinue }: { caseFile: ReturnType<typeof useDemoFlow>["caseFile"]; onContinue: () => void }) {
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[calc(100vh-68px)] flex-1 flex-col overflow-y-auto bg-[#FBFBFB] px-5 py-7 font-google-sans text-[#182026] sm:px-8 sm:py-10 lg:px-10 lg:py-14">
    <div className="mx-auto flex w-full max-w-[900px] flex-1 flex-col"><div className="border-b border-[#E1E6E8] pb-5"><p className="text-[11px] font-medium tracking-tight text-[#6D777C]">Financial Queries · Current info</p><h1 className="mt-2 text-[28px] font-normal leading-tight tracking-tight text-[#18191A] sm:text-[40px]">Current information</h1><p className="mt-3 max-w-[700px] text-[13px] leading-6 text-[#667074]">This is the current state of the reported recovery before the boundary review establishes what can be concluded.</p></div><div className="mt-7 rounded-[9px] border border-[#DCE2E5] bg-white px-5 py-5 sm:px-7 sm:py-7"><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-[#F15A29] px-3 py-1.5 text-[11px] font-semibold text-white">Unverified</span><span className="text-[13px] font-semibold tracking-tight text-[#252A2C]">Provider reports: ${caseFile.reportedAmount.toLocaleString("en-US")} recovered</span></div><p className="mt-4 text-[12px] leading-5 text-[#667074]">Avenrow Commerce Group · Amazon US · Q1 2026 · ASIN B0MARGIN42 · Provider case 1842</p><div className="mt-5 border-t border-[#E8EBEC] pt-5"><p className="text-[13px] font-semibold tracking-tight text-[#252A2C]">What is not yet established</p><ul className="mt-3 space-y-2 text-[12px] leading-5 text-[#667074]"><li>Whether the payout was issued and matched to the settlement.</li><li>Whether the reported amount reached the account and ledger.</li><li>Whether reversals or offsets change the close position.</li></ul></div><p className="mt-5 border-t border-[#E8EBEC] pt-5 text-[12px] leading-5 text-[#667074]">Finance sign-off remains open because the payout has not yet been matched to the ledger.</p></div><div className="mt-auto flex justify-end border-t border-[#E1E6E8] pt-5"><button type="button" onClick={onContinue} className="rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black">Continue</button></div></div>
  </motion.div>;
}

function EvidenceReviewInterlude({ reducedMotion, onComplete }: { reducedMotion: boolean; onComplete: () => void }) {
  const [showEvidence, setShowEvidence] = useState(reducedMotion);
  const [showComplete, setShowComplete] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const evidenceTimer = window.setTimeout(() => setShowEvidence(true), 650);
    const completeTimer = window.setTimeout(() => setShowComplete(true), 5000);
    const advanceTimer = window.setTimeout(onComplete, 6500);
    return () => {
      window.clearTimeout(evidenceTimer);
      window.clearTimeout(completeTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <motion.div initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="relative min-h-[calc(100vh-68px)] w-full flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
      {showEvidence ? <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="mx-auto min-h-[calc(100vh-68px)] w-full max-w-[1120px] py-8"><EvidenceReviewOnly showComplete={showComplete} onComplete={onComplete} /></motion.div> : null}
    </motion.div>
  );
}

function BoundaryWorkspace({ phase, reducedMotion, onCommit, onEvidenceReviewComplete, onStartEvidenceReview }: { phase: ScenePhase; reducedMotion: boolean; onCommit: () => void; onEvidenceReviewComplete: () => void; onStartEvidenceReview: () => void }) {
  const examining = phase === "examining";
  const { caseFile } = useDemoFlow();
  const [showCurrentInfo, setShowCurrentInfo] = useState(false);

  if (phase === "evidence-review") return <EvidenceReviewInterlude reducedMotion={reducedMotion} onComplete={onEvidenceReviewComplete} />;
  if (showCurrentInfo) return <CurrentInfoBoundary caseFile={caseFile} onContinue={() => setShowCurrentInfo(false)} />;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="border-b border-[#E4E4E4] pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-tight text-[#8A969D]">Financial Queries / Boundary setting</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[34px]">Initial Financial Position Review</h1>
              <p className="mt-2 text-[12px] leading-5 text-[#77797A]">The investigation begins by fixing what Margin is examining—and what it is not yet allowed to conclude.</p><div className="mt-4 flex flex-wrap items-center gap-2"><button type="button" onClick={onStartEvidenceReview} className="rounded-[7px] border border-[#C9D9E2] bg-white px-3 py-2 text-[11px] font-semibold tracking-tight text-[#315F89] transition hover:bg-[#F7FAFC]">Evidence review</button><button type="button" data-demo-target="boundary-current-info" onClick={() => setShowCurrentInfo(true)} className="rounded-[7px] bg-[#18191A] px-3 py-2 text-[11px] font-semibold tracking-tight text-white transition hover:bg-black">Current info</button></div>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EEF1F3] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#56636B]">Defined</span>
              <span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#315F89]">Read-only</span>
            </div>
          </div>
          <div className="mt-5 rounded-[9px] border border-[#C9D9E2] bg-[#F7FAFC] px-4 py-4 sm:px-5 sm:py-5"><p className="text-[10px] font-semibold uppercase tracking-tight text-[#607887]">Material question</p><p className="mt-2 max-w-[820px] text-[18px] font-semibold leading-7 tracking-tight text-[#182026] sm:text-[23px] sm:leading-8">Can provider case 1842’s reported ${caseFile.reportedAmount.toLocaleString("en-US")} recovery be counted, defended, and closed?</p><p className="mt-2 text-[11px] text-[#6D7B83]">Provider-reported recovery · ${caseFile.reportedAmount.toLocaleString("en-US")} · Read-only to begin</p></div>
          <div className="mt-3 grid gap-px overflow-hidden rounded-[8px] border border-[#DCE5EA] bg-[#DCE5EA] sm:grid-cols-4">{[["Account", "Avenrow Commerce Group"], ["Marketplace", "Amazon US"], ["Entity", "US operating entity"], ["Period", "Q1 2026"]].map(([label, value]) => <div key={label} className="bg-white px-3 py-3 sm:px-4"><p className="text-[10px] uppercase tracking-tight text-[#98A2A7]">{label}</p><p className="mt-1 text-[12px] font-semibold tracking-tight text-[#303638]">{value}</p></div>)}</div>
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-[7px] border border-[#E4E4E4] bg-white px-3 py-2.5 text-[11px]"><span className="font-medium text-[#77797A]">Case state</span><span className="rounded-full bg-[#F0F0F0] px-2.5 py-1 font-semibold text-[#686A6B]">Unverified</span><span className="text-[#A0A1A1]">→</span><span className={`rounded-full px-2.5 py-1 font-semibold ${examining ? "bg-[#EAF4ED] text-[#3F6B4E]" : "bg-[#F7F7F7] text-[#A0A1A1]"}`}>Examined</span><span className="ml-auto text-[#77797A]">{examining ? "Read-only examination started" : "Awaiting boundary commit"}</span></div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.8fr)]">
          <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-7">
            <div className="mb-3 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#18191A]" />
                <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Defined review boundary</h2>
              </div>
              <span className="rounded-full bg-[#EEF1F3] px-2.5 py-1 text-[10px] font-semibold text-[#56636B]">Inside scope</span>
            </div>
            <div>
              {scopeRows.map(([label, value]) => <ScopeRow key={label} label={label} value={value} />)}
            </div>
            <div className="mt-6 border-t border-[#EEEEEE] pt-5">
              <SceneCursorTarget
                scene={2}
                label="Begin read-only examination" targetId="begin-examination"
                completeLabel="Read-only examination started"
                onCommit={onCommit}
              />
              <p className={`mt-3 text-right text-[11px] font-medium tracking-tight ${examining ? "text-[#3F6B4E]" : "text-[#969797]"}`}>{examining ? "Observable confirmation: records can now be examined without changing source systems." : "The cursor commits the defined boundary before examination begins."}</p>
            </div>
          </section>
          <EvidenceLedger />
        </div>

        <ReviewRules />

        <motion.p
          animate={{ opacity: examining ? 1 : 0.72 }}
          className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]"
        >
          First establish what can actually be examined.
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function DemoSceneTwo({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ScenePhase>(embedded ? "scope" : reducedMotion ? "examining" : "scope");

  useEffect(() => {
    if (embedded) {
      const timeline: Array<[number, ScenePhase]> = [[1200, "evidence-hover"], [2200, "evidence-click"], [2950, "evidence-review"]];
      const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
      return () => timers.forEach(window.clearTimeout);
    }
    if (reducedMotion) {
      setPhase("examining");
      return;
    }

    const timeline: Array<[number, ScenePhase]> = [
      [1500, "button-hover"],
      [2800, "button-click"],
      [3650, "examining"],
    ];
    const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  useEffect(() => {
    if (!embedded || phase !== "button-hover") return;
    const clickTimer = window.setTimeout(() => setPhase("button-click"), 850);
    const commitTimer = window.setTimeout(() => { document.querySelector<HTMLButtonElement>('[data-demo-target="begin-examination"]')?.click(); }, 1250);
    const examineTimer = window.setTimeout(() => setPhase("examining"), 1650);
    return () => {
      window.clearTimeout(clickTimer);
      window.clearTimeout(commitTimer);
      window.clearTimeout(examineTimer);
    };
  }, [embedded, phase]);

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={2} />}
        <SceneCursor phase={phase} reducedMotion={reducedMotion} />
        <BoundaryWorkspace phase={phase} reducedMotion={reducedMotion} onCommit={() => setPhase("examining")} onStartEvidenceReview={() => setPhase("evidence-review")} onEvidenceReviewComplete={() => setPhase("button-hover")} />
      </section>
    </main>
  );
}
