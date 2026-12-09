import { Check, FileText, Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

type PositionStatement = {
  amount?: string;
  text: string;
  tone: "neutral" | "cobalt" | "orange" | "warning";
};

const positionStatements: PositionStatement[] = [
  { text: "The provider-reported $42,800 should not be treated as fully recovered.", tone: "neutral" },
  { amount: "$31,400", text: "is supported as paid and reconciled.", tone: "cobalt" },
  { amount: "$3,600", text: "was later offset.", tone: "warning" },
  { amount: "$4,200", text: "was approved, but payment is not yet verified.", tone: "orange" },
  { amount: "$2,100", text: "remains incomplete because required evidence is missing.", tone: "neutral" },
  { amount: "$1,500", text: "does not currently support further action.", tone: "warning" },
  { text: "The open position is $6,300: $4,200 payment not verified plus $2,100 incomplete evidence, included within the $42,800 baseline.", tone: "warning" },
];

const statementStyles = {
  neutral: { border: "#E1E1E1", background: "#FCFCFC", dot: "#858787", text: "#4D4F50" },
  cobalt: { border: "#BBD8F2", background: "#F8FBFE", dot: "#0B74DE", text: "#315F89" },
  orange: { border: "#EBD1AE", background: "#FFFBF5", dot: "#C97823", text: "#8D612F" },
  warning: { border: "#E5CACA", background: "#FFF9F9", dot: "#A45757", text: "#8B5555" },
};

const confidenceRows = [
  { label: "Position", value: "Supported with unresolved items", tone: "cobalt" },
  { label: "Evidence completeness", value: "Partial", tone: "orange" },
  { label: "Further action", value: "Justified for defined items", tone: "indigo" },
  { label: "Closure", value: "Not complete", tone: "warning" },
] as const;

const confidenceStyles = {
  cobalt: { border: "#C9DFF2", background: "#F8FBFE", dot: "#0B74DE", value: "#315F89" },
  orange: { border: "#EBD1AE", background: "#FFFBF5", dot: "#C97823", value: "#8D612F" },
  indigo: { border: "#D4D6F0", background: "#FAFAFF", dot: "#5A61B9", value: "#5159A1" },
  warning: { border: "#E5CACA", background: "#FFF9F9", dot: "#A45757", value: "#8B5555" },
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

function ConclusionHeader({ complete, reducedMotion, title, reportedAmount }: { complete: boolean; reducedMotion: boolean; title: string; reportedAmount: number }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-[#969797]">Plain-language conclusion</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">The financial position is written in plain language</h1>
          <p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{title}</p>
        </div>
        <div className="rounded-[8px] border border-[#DEDEDE] bg-white px-4 py-3 text-right">
          <p className="text-[10px] text-[#969797]">Provider-reported recovery</p>
          <p className="mt-1 text-[17px] font-semibold tracking-tight text-[#222425]">${reportedAmount.toLocaleString("en-US")}</p>
        </div>
        <motion.div
          animate={complete ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {complete ? "Position established" : "Writing position"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[720px] text-[12px] leading-5 text-[#77797A]">The answer is stated directly so it can be carried into finance, leadership, operations, or a provider conversation.</p>
    </div>
  );
}

function StatementRow({ statement, index, visibleCount, reducedMotion }: { statement: PositionStatement; index: number; visibleCount: number; reducedMotion: boolean }) {
  const visible = index < visibleCount;
  const focused = index === visibleCount - 1 && visibleCount < positionStatements.length;
  const styles = statementStyles[statement.tone];

  return (
    <AnimatePresence initial={!reducedMotion}>
      {visible ? (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-5 sm:pl-6"
        >
          {index < positionStatements.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
          <span style={{ backgroundColor: styles.dot }} className="absolute left-0 top-[23px] z-10 h-1.5 w-1.5 rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
          <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "The reported recovery is tested before it becomes a financial position." : "The next statement narrows what the records support."}</p>
          <div style={{ borderColor: focused ? "#AFC9DE" : styles.border, backgroundColor: focused ? "#FFFFFF" : styles.background }} className="rounded-[6px] border px-3 py-3 sm:px-4">
            <p style={{ color: styles.text }} className="text-[12px] leading-5 tracking-tight sm:text-[13px]">
              {statement.amount ? <span className="font-semibold">{statement.amount} </span> : null}{statement.text}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function PositionPanel({ visibleCount, reducedMotion }: { visibleCount: number; reducedMotion: boolean }) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
        <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#5E6061]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Position established</h2></div>
        <span className="text-[10px] text-[#969797]">{visibleCount} of {positionStatements.length} statements linked</span><div className="h-px flex-1 bg-[#DCE8EE]" />
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6">
        {positionStatements.map((statement, index) => <StatementRow key={`${statement.amount ?? "opening"}-${statement.text}`} statement={statement} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} />)}
      </div>
    </section>
  );
}

function ConfidencePanel({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
            <div className="flex items-center gap-2"><Check className="h-4 w-4 text-[#3F6B4E]" strokeWidth={1.9} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Evidence confidence</h2></div>
            <span className="text-[11px] text-[#969797]">No score assigned</span>
          </div>
          <div className="space-y-2.5">
            {confidenceRows.map((row, index) => {
              const styles = confidenceStyles[row.tone];
              return (
                <motion.div
                  key={row.label}
                  initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.08 }}
                  style={{ borderColor: styles.border, backgroundColor: styles.background }}
                  className="rounded-[6px] border px-3 py-3"
                >
                  <div className="flex items-center gap-2"><span style={{ backgroundColor: styles.dot }} className="h-1.5 w-1.5 rounded-full" /><span className="text-[11px] text-[#77797A]">{row.label}</span></div>
                  <p style={{ color: styles.value }} className="mt-1.5 text-[12px] font-medium tracking-tight">{row.value}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function CarryForwardPanel({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#CFE3D5] bg-[#F8FBF8] px-5 py-5 sm:px-6"
        >
          <p className="text-[11px] text-[#587361]">Decision-ready language</p>
          <p className="mt-2 text-[14px] font-semibold leading-5 tracking-tight text-[#2F553C]">An answer that can survive a hard question.</p>
          <p className="mt-2 text-[11px] leading-5 text-[#587361]">The unresolved items remain visible instead of being hidden inside a summary number.</p>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function EmbeddedPositionStatus() {
  const rows = [
    ["Position", "Supported with unresolved items", "#315F89", "#F8FBFE", "#C9DFF2"],
    ["Evidence completeness", "Partial", "#8D612F", "#FFFBF5", "#EBD1AE"],
    ["Further action", "Justified for defined items", "#5159A1", "#FAFAFF", "#D4D6F0"],
    ["Closure", "Not complete", "#8B5555", "#FFF9F9", "#E5CACA"],
    ["Review state", "Ready for ownership", "#56636B", "#F7F7F7", "#E1E1E1"],
  ];

  return (
    <aside className="overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6"><div className="flex items-center gap-2"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Position status</h2><p className="mt-1 text-[11px] text-[#969797]">The position is carried forward with its limits visible.</p></div><span className="text-[10px] text-[#969797]">No score assigned</span><div className="h-px flex-1 bg-[#DCE8EE]" /></div></div>
      <div className="relative px-5 pb-5 sm:px-6">
        {rows.map(([label, value, color, background, border], index) => (
          <div key={label} className="relative pl-5 sm:pl-6">
            {index < rows.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
            <span className="absolute left-0 top-[22px] z-10 h-1.5 w-1.5 rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
            <p className="pb-2 pt-1 text-[10px] leading-4 text-[#66737F]">{index === 0 ? "The evidence position is stated before action is assigned." : "The next control boundary remains explicit."}</p>
            <div className="rounded-[6px] border px-3 py-2.5" style={{ color, backgroundColor: background, borderColor: border }}><p className="text-[10px] opacity-80">{label}</p><p className="mt-1 text-[11px] font-semibold tracking-tight">{value}</p></div>
          </div>
        ))}
      </div>
    </aside>
  );
}

function DecisionReadySummary() {
  const rows = [
    ["Supported and reconciled", "$31,400"],
    ["Requires verification", "$4,200"],
    ["Offset or correction required", "$3,600"],
    ["Incomplete evidence", "$2,100"],
    ["No action justified", "$1,500"],
  ];

  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#DCE8EE] bg-white">
      <div className="px-5 pb-4 pt-5 sm:px-6"><div className="flex items-center gap-2"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Decision-ready summary</h2><p className="mt-1 text-[11px] text-[#969797]">A concise position that can move into the next conversation.</p></div><span className="text-[10px] text-[#969797]">5 outcomes linked</span><div className="h-px flex-1 bg-[#DCE8EE]" /></div></div>
      <div className="relative px-5 pb-5 sm:px-6">
        {rows.map(([label, amount], index) => (
          <div key={label} className="relative pl-5 sm:pl-6">
            {index < rows.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
            <span className="absolute left-0 top-[22px] z-10 h-1.5 w-1.5 rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
            <p className="pb-2 pt-1 text-[10px] leading-4 text-[#66737F]">{index === 0 ? "The supported amount leads the decision-ready position." : "The next outcome stays separate rather than being absorbed into one total."}</p>
            <div className="flex items-center justify-between gap-4 rounded-[6px] border border-[#E7EEF2] bg-[#FCFDFE] px-3 py-2.5"><span className="text-[11px] text-[#666869]">{label}</span><span className="text-[12px] font-semibold tracking-tight text-[#315F89]">{amount}</span></div>
          </div>
        ))}
        <div className="mt-3 rounded-[6px] border border-[#E5CACA] bg-[#FFF9F9] px-3 py-3"><div className="flex items-center justify-between gap-3"><span className="text-[11px] font-semibold text-[#874A4A]">Open position within baseline</span><span className="text-[14px] font-semibold tracking-tight text-[#944A4A]">$6,300</span></div><p className="mt-1 text-[10px] leading-4 text-[#905F5F]">$4,200 payment not verified + $2,100 incomplete evidence = $6,300. This is included within the $42,800 baseline, not added to it.</p></div>
      </div>
    </section>
  );
}

function SceneFiveFinancialAnalysis({ reducedMotion }: { reducedMotion: boolean }) {
  const paragraphs = [
    "Margin starts with the provider-reported recovery, then separates what the connected records can actually carry into the financial position.",
    "The supported paid amount is $31,400. The remaining $6,300 stays visible as an unresolved position rather than being presented as recovered cash.",
    "The $3,600 offset, $2,100 incomplete evidence boundary, and $4,200 payment-verification gap each retain their own consequence for the next decision.",
  ];
  const nodes = [
    ["Financial position established", "The conclusion can move into finance and leadership."],
    ["Supported paid · $31,400", "Payout, settlement, and ledger treatment agree."],
    ["Open position · $6,300", "$4,200 payment not verified + $2,100 incomplete evidence."],
    ["Offset identified · $3,600", "Later movement reduces the supported position."],
    ["Action boundary", "Defined items justify follow-through; the full baseline does not."],
  ];

  return (
    <section className="mt-7 border-t border-[#E4E4E4] pt-6" aria-label="Financial Analysis">
      <div className="rounded-[8px] border border-[#DCE8EE] bg-white px-5 py-5 sm:px-7 sm:py-6">
        <header className="border-b border-[#E7EEF2] pb-4"><p className="text-[10px] font-medium tracking-[0.08em] text-[#7C8A92]">Financial Analysis</p><h2 className="mt-1 text-[20px] font-normal tracking-[-0.025em] text-[#182026] sm:text-[25px]">Financial analysis</h2><p className="mt-2 max-w-[780px] text-[12px] leading-5 text-[#6D7880]">The position is deconstructed paragraph by paragraph so each conclusion remains connected to the evidence boundary that produced it.</p></header>
        <div className="relative mt-5 pl-5 sm:pl-8"><div className="absolute bottom-3 left-[3px] top-3 w-px bg-[#D8E0E4]" aria-hidden="true" /><div className="space-y-4">{paragraphs.map((paragraph, index) => <motion.p key={paragraph} initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : index * 0.12 }} className="relative text-[12px] leading-5 text-[#59666E] sm:text-[13px] sm:leading-6"><span className="absolute -left-[20px] top-[8px] h-1.5 w-1.5 rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />{paragraph}</motion.p>)}</div></div>
        <div className="mt-6 border-t border-[#E7EEF2] pt-5"><div className="grid gap-3 sm:grid-cols-2">{nodes.map(([label, detail], index) => <motion.div key={label} initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.35 + index * 0.1 }} className={`relative rounded-[7px] border border-[#E2E8EB] bg-[#F7F9FA] px-3 py-3 ${index % 2 === 1 ? "sm:translate-y-3" : ""}`}><span className="absolute -left-[5px] top-4 h-2 w-2 rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" /><p className="text-[11px] font-semibold tracking-tight text-[#364852]">{label}</p><p className="mt-1 text-[10px] leading-4 text-[#71808A]">{detail}</p></motion.div>)}</div></div>
      </div>
    </section>
  );
}

function EmbeddedPositionWorkspace({ reducedMotion }: { reducedMotion: boolean }) {
  const flow = useDemoFlow();
  const established = flow.position.established;
  const [visibleCount, setVisibleCount] = useState(1);

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">
            <p className="text-[11px] text-[#969797]">Financial positions / Position established</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Financial position</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p></div>
              <div className="flex flex-wrap items-center justify-end gap-2"><span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[10px] font-semibold tracking-tight text-[#315F89]">{established ? "Position established" : "Writing position"}</span><span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported recovery: $42,800</span></div>
            </div>
            <p className="mt-3 max-w-[760px] text-[12px] leading-5 text-[#77797A]">The conclusion is stated directly so it can be carried into finance, leadership, operations, or a provider conversation.</p>
          </header>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.78fr)]">
            <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4"><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#5E6061]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Plain-language position</h2></div><span className="text-[10px] text-[#969797]">Decision-ready</span></div>
              <div className="space-y-2.5">{positionStatements.map((statement, index) => <StatementRow key={`${statement.amount ?? "opening"}-${statement.text}`} statement={statement} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} />)}</div>
              {visibleCount < positionStatements.length ? <button type="button" data-demo-target="position-statement-next" onClick={() => setVisibleCount((count) => Math.min(count + 1, positionStatements.length))} className="mt-4 inline-flex items-center gap-2 rounded-[7px] border border-[#DCE5EA] bg-[#F7FAFC] px-3 py-2 text-[11px] font-semibold tracking-tight text-[#315F89]"><MousePointer2 className="h-3.5 w-3.5" />Reveal next position statement</button> : null}
              <SceneCursorTarget scene={5} targetId="financial-position" label="Establish financial position" completeLabel="Position established" />
            </section>
            <EmbeddedPositionStatus />
          </div>

          <DecisionReadySummary />

          <SceneFiveFinancialAnalysis reducedMotion={reducedMotion} />

          <section className="mt-5 rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6"><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">What this means</h2><p className="mt-2 text-[12px] leading-5 text-[#777A9B]">The reported recovery cannot be carried forward as one clean recovered amount. The supported, unresolved, offset, incomplete, and closed states must remain separate for the next action.</p><p className="mt-3 text-[11px] font-semibold tracking-tight text-[#5159A1]">Margin has established the position. The next step is to assign ownership to the defined unresolved items.</p></section>
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The conclusion is written so the next decision does not require another dashboard.</p>
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneFive({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [visibleCount, setVisibleCount] = useState(embedded ? 0 : reducedMotion ? positionStatements.length : 0);

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) {
      setVisibleCount(positionStatements.length);
      return;
    }

    setVisibleCount(0);
    const timers = positionStatements.map((_, index) => window.setTimeout(() => setVisibleCount(index + 1), 650 + index * 600));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const effectiveVisibleCount = flow.position.established ? positionStatements.length : visibleCount;
  const complete = effectiveVisibleCount >= positionStatements.length;

  if (embedded) return <EmbeddedPositionWorkspace reducedMotion={reducedMotion} />;

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={5} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <ConclusionHeader complete={complete} reducedMotion={reducedMotion} title={flow.caseFile.title} reportedAmount={flow.caseFile.reportedAmount} />
            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.78fr)]">
              <PositionPanel visibleCount={effectiveVisibleCount} reducedMotion={reducedMotion} />
              <div className="space-y-5">
                <ConfidencePanel visible={complete} reducedMotion={reducedMotion} />
                <CarryForwardPanel visible={complete} reducedMotion={reducedMotion} />
              </div>
            </div>
            {embedded ? (
              <SceneCursorTarget
                scene={5}
                label="Establish financial position"
                completeLabel="Position established"
                onCommit={() => setVisibleCount(positionStatements.length)}
              />
            ) : null}
            <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The conclusion is written so the next decision does not require another dashboard.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
