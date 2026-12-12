import { AlertTriangle, Check, Info, Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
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

const positionStates: PositionState[] = [
  { amount: "$31,400", label: "Paid and reconciled", note: "Payment and ledger treatment agree", evidence: "Payout + settlement + ledger", tone: "cobalt" },
  { amount: "$4,200", label: "Approved, payment not verified", note: "Action required before recognition", evidence: "Approval record + payout gap", tone: "orange" },
  { amount: "$3,600", label: "Reversed or offset", note: "Later movement reduces the supported position", evidence: "Settlement + reversal check", tone: "warning" },
  { amount: "$2,100", label: "Incomplete evidence", note: "The record set cannot support a conclusion", evidence: "Missing payout detail", tone: "neutral" },
  { amount: "$1,500", label: "No action justified", note: "Under examination with no supported action", evidence: "Evidence review", tone: "indigo" },
  { amount: "$6,300", label: "Open position requiring further evidence", note: "$4,200 payment not verified + $2,100 incomplete evidence", evidence: "Included within the $42,800 baseline", tone: "warning" },
];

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

function PositionHeader({ complete, reducedMotion, title }: { complete: boolean; reducedMotion: boolean; title: string }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] text-[#969797]">Position classification</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">The reported number breaks into real states</h1>
          <p className="mt-2 text-[11px] text-[#77797A]">{title}</p>
        </div>
        <div className="rounded-[8px] border border-[#DEDEDE] bg-white px-4 py-3 text-right">
          <p className="text-[10px] text-[#969797]">Provider-reported recovery</p>
          <p className="mt-1 text-[17px] font-semibold tracking-tight text-[#222425]">$42,800</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[650px] text-[12px] leading-5 text-[#77797A]">Margin-established position: classified by evidence state.</p>
        <motion.span
          animate={complete ? { backgroundColor: "#F0F4FF", color: "#515AA7", borderColor: "#D4D8F0" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {complete ? "Position classified" : "Classifying states"}
        </motion.span>
      </div>
    </div>
  );
}

function StateCard({ state, index, visibleCount, reducedMotion }: { state: PositionState; index: number; visibleCount: number; reducedMotion: boolean }) {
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
          {index < positionStates.length - 2 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
          <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
          <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "Opening state establishes the supported financial position." : `Independent state follows ${positionStates[index - 1].label} · ${positionStates[index - 1].evidence}.`}</p>
          <div className="flex items-start gap-3 px-3 py-3 sm:px-4">
            <div style={{ backgroundColor: styles.background, color: styles.dot }} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px]"><Check className="h-3.5 w-3.5" strokeWidth={2.6} /></div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="min-w-0 text-[11px] font-semibold tracking-tight text-[#36404A]"><span style={{ color: styles.amount }} className="mr-2 text-[13px] font-semibold tracking-tight">{state.amount}</span>{state.label}</h3>
              </div>
              <p style={{ color: styles.label }} className="mt-1 text-[11px] leading-4">{state.note}</p>
              <p className="mt-1 text-[10px] tracking-tight text-[#9AA7B0]">Evidence basis: {state.evidence}</p>
            </div>
          </div>
        </motion.article>
      ) : null}
    </AnimatePresence>
  );
}

const forensicTrail = [
  { label: "Reported recovery", detail: "$42,800 provider baseline", tone: "bg-[#EEF3F5] text-[#315F89]" },
  { label: "Operational event", detail: "Inventory movement · receiving delta", tone: "bg-[#F4F4F4] text-[#596164]" },
  { label: "Amazon decision", detail: "Case 1842 · approval record", tone: "bg-[#F0F4FF] text-[#515AA7]" },
  { label: "Settlement and payout", detail: "Settlement line · cash path", tone: "bg-[#EEF7F0] text-[#3F6B4E]" },
  { label: "Reconciliation hold", detail: "Reversal check · ledger treatment", tone: "bg-[#FFF4E8] text-[#97662F]" },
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C8991]">Forensic evidence trail</p>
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#A55F17]">Why the hold remains</p>
            <p className="mt-1 text-[11px] leading-5 text-[#805D44]">$4,200 is approved but not tied to a verified payout, while $2,100 remains unsupported by complete records. The $6,300 open position stays inside the $42,800 baseline until those paths are established.</p>
          </div>
          <div className="shrink-0 text-left sm:text-right"><p className="text-[10px] text-[#A07B62]">Open position</p><p className="mt-0.5 text-[17px] font-semibold tracking-tight text-[#944A4A]">$6,300</p></div>
        </div>
      </div>
    </section>
  );
}

function Breakdown({ visibleCount, reducedMotion }: { visibleCount: number; reducedMotion: boolean }) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
        <div>
          <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Position breakdown</h2>
          <p className="mt-1 text-[11px] text-[#969797]">States are classified independently instead of rolled into one outcome.</p>
        </div>
        <span className="text-[11px] font-medium text-[#9AA7B0]">{visibleCount} of {positionStates.length} states linked</span><div className="h-px flex-1 bg-[#DCE8EE]" />
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6">
        {positionStates.map((state, index) => <StateCard key={state.label} state={state} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} />)}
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

function ClassificationControl({ committed }: { committed: boolean }) {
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
    </aside>
  );
}

function ClassificationRegister() {
  const rows = [
    ["Paid and reconciled", "$31,400", "Payout + ledger", "Supported and closed financially", "Durable record"],
    ["Approved, not verified", "$4,200", "Approval record", "May be payable, payment unverified", "Verification"],
    ["Reversed or offset", "$3,600", "Later movement", "Original support reduced", "Ledger correction"],
    ["Incomplete evidence", "$2,100", "Missing records", "No conclusion yet", "Evidence request"],
    ["No action justified", "$1,500", "No supported action", "Close with rationale", "Durable record"],
  ];

  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6">
        <div className="flex items-center gap-2">
          <div>
            <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Classification register</h2>
            <p className="mt-1 text-[11px] text-[#969797]">Each state carries its own evidence basis and next state.</p>
          </div>
          <span className="text-[11px] font-medium text-[#9AA7B0]">5 states linked</span>
          <div className="h-px flex-1 bg-[#DCE8EE]" />
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6">
        {rows.map(([state, amount, basis, meaning, next], index) => {
          const styles = toneStyles[positionStates[index].tone];
          return (
            <article key={state} className="relative pl-5 sm:pl-6">
              {index < rows.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
              <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
              <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "The classified states become the durable register." : `Next state follows ${rows[index - 1][0]} · ${rows[index - 1][4]}.`}</p>
              <div className="rounded-[6px] border border-[#E7EEF2] bg-[#FCFDFE] px-3 py-3 sm:px-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[11px] font-semibold tracking-tight text-[#36404A]"><span style={{ color: styles.amount }} className="mr-2 text-[13px] font-semibold tracking-tight">{amount}</span>{state}</h3>
                </div>
                <div className="mt-2 grid gap-2 text-[10px] leading-4 sm:grid-cols-3 sm:gap-4">
                  <div><span className="block text-[#9AA7B0]">Evidence basis</span><span className="font-medium text-[#58656D]">{basis}</span></div>
                  <div><span className="block text-[#9AA7B0]">Financial meaning</span><span className="text-[#666869]">{meaning}</span></div>
                  <div><span className="block text-[#9AA7B0]">Next state</span><span className="font-semibold text-[#515AA7]">{next}</span></div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EmbeddedClassificationWorkspace({ reducedMotion }: { reducedMotion: boolean }) {
  const flow = useDemoFlow();
  const committed = flow.classifications.committed;
  const [visibleCount, setVisibleCount] = useState(1);

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">
            <p className="text-[11px] text-[#969797]">Financial positions / Position classification</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Position classification</h1>
                <p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <span className="rounded-full bg-[#F0F4FF] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#515AA7]">{committed ? "Position classified" : "Classification in progress"}</span>
                <span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported recovery: $42,800</span>
              </div>
            </div>
            <p className="mt-3 max-w-[730px] text-[12px] leading-5 text-[#77797A]">Margin-established position: each amount is classified by evidence state before any action is recommended.</p>
          </header>

          <ForensicEvidenceTrail compact />
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.78fr)]">
            <section className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
              <div className="px-5 pb-4 pt-5 sm:px-6">
                <div className="mb-4 flex items-center gap-2"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Position breakdown</h2><p className="mt-1 text-[11px] text-[#969797]">States are classified independently instead of rolled into one outcome.</p></div><span className="text-[11px] font-medium text-[#9AA7B0]">{visibleCount} of 5 states linked</span><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
              </div>
              <div className="relative px-5 pb-5 sm:px-6">
                {positionStates.slice(0, 5).map((state, index) => <StateCard key={state.label} state={state} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} />)}
              </div>
              {visibleCount < 5 ? <button type="button" data-demo-target="classification-state-next" onClick={() => setVisibleCount((count) => Math.min(count + 1, 5))} className="mt-4 inline-flex items-center gap-2 rounded-[7px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-2 text-[11px] font-semibold tracking-tight text-[#315F89]"><MousePointer2 className="h-3.5 w-3.5" />Classify next state</button> : null}
              <div className="mt-3 rounded-[8px] border border-[#E5CACA] bg-[#FFF9F9] px-4 py-3">
                <div className="flex items-center justify-between gap-3"><span className="text-[12px] font-semibold tracking-tight text-[#874A4A]">Open position requiring further evidence</span><span className="text-[17px] font-semibold tracking-tight text-[#944A4A]">$6,300</span></div>
                <p className="mt-1 text-[10px] leading-4 text-[#905F5F]">$4,200 payment not verified + $2,100 incomplete evidence. Included within the $42,800 baseline; do not add it again.</p>
              </div>
            </section>
            <ClassificationControl committed={committed} />
          </div>

          <ClassificationRegister />

          <section className="mt-5 rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6">
            <div className="flex items-start gap-3"><Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5A61B9]" strokeWidth={1.8} /><div><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">Position note</h2><p className="mt-2 text-[12px] font-semibold leading-5 tracking-tight text-[#424A92]">Approved does not mean paid. Paid does not mean reconciled.</p><p className="mt-1 text-[11px] leading-5 text-[#777A9B]">Margin preserves each state so the next action can be assigned without overstating the reported recovery.</p></div></div>
          </section>

          <SceneCursorTarget scene={4} targetId="classification-commit" label="Commit classified position" completeLabel="Position classification committed" />
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The reported number is now separated into financial states.</p>
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneFour({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [visibleCount, setVisibleCount] = useState(embedded ? 0 : reducedMotion ? positionStates.length : 0);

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

  const effectiveVisibleCount = flow.classifications.committed ? positionStates.length : visibleCount;
  const complete = effectiveVisibleCount >= positionStates.length;

  if (embedded) return <EmbeddedClassificationWorkspace reducedMotion={reducedMotion} />;

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={4} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <PositionHeader complete={complete} reducedMotion={reducedMotion} title={flow.caseFile.title} />
            <ForensicEvidenceTrail />
            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.78fr)]">
              <Breakdown visibleCount={effectiveVisibleCount} reducedMotion={reducedMotion} />
              <div className="space-y-5">
                <Explanation visible={complete} reducedMotion={reducedMotion} />
                <Summary visible={complete} reducedMotion={reducedMotion} />
                <div className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
                  <div className="flex items-center gap-2 border-b border-[#EEEEEE] pb-4"><Check className="h-4 w-4 text-[#3F6B4E]" strokeWidth={1.9} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence state</h2></div>
                  <p className="mt-4 text-[12px] leading-5 text-[#77797A]">Supported, actionable, examined, incomplete, and reversed states remain visible side by side.</p>
                </div>
              </div>
            </div>
            {embedded ? (
              <SceneCursorTarget
                scene={4}
                targetId="classification-commit"
                label="Commit classified position"
                completeLabel="Position classification committed"
                onCommit={() => setVisibleCount(positionStates.length)}
              />
            ) : null}
            <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">Calibrated certainty means the number can become smaller.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
