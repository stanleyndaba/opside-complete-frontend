import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check, ChevronRight, CircleDot, FileText, Search, X } from "lucide-react";
import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { YouCursor as MousePointer2 } from "@/components/demo/YouCursor";

type InspectionStage = "overview" | "focus" | "zoomed" | "scrolling" | "retracting" | "expanded";

type EvidenceRow = {
  id: string;
  source: string;
  record: string;
  detail: string;
  amount: string;
  status: string;
  tone: "blue" | "green" | "amber";
};

const evidenceRows: EvidenceRow[] = [
  {
    id: "settlement",
    source: "Amazon",
    record: "Settlement batch · SETTLE-2026-Q1",
    detail: "Cash realization path tied to the reported reimbursement.",
    amount: "$6,900",
    status: "Connected",
    tone: "blue",
  },
  {
    id: "reversal",
    source: "Amazon",
    record: "Post-payout reversal window",
    detail: "Later offset remains visible before the position can close.",
    amount: "$1,500",
    status: "Needs review",
    tone: "amber",
  },
  {
    id: "ledger",
    source: "ERP",
    record: "Inventory variance account · Q1",
    detail: "Ledger treatment connected to the approved event amount.",
    amount: "$8,400",
    status: "Connected",
    tone: "green",
  },
];

const cursorPosition: Record<InspectionStage, { left: string; top: string }> = {
  overview: { left: "16%", top: "77%" },
  focus: { left: "60%", top: "53%" },
  zoomed: { left: "60%", top: "53%" },
  scrolling: { left: "60%", top: "53%" },
  retracting: { left: "110%", top: "110%" },
  expanded: { left: "110%", top: "110%" },
};

function StatusPill({ tone, children }: { tone: EvidenceRow["tone"]; children: ReactNode }) {
  const styles = {
    blue: "bg-[#EEF5FA] text-[#315F89]",
    green: "bg-[#EAF4ED] text-[#3F6B4E]",
    amber: "bg-[#FFF5E9] text-[#94663A]",
  };
  return <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${styles[tone]}`}>{children}</span>;
}

function EvidenceRowView({ row, selected, onSelect }: { row: EvidenceRow; selected: boolean; onSelect: () => void }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onSelect}
      animate={{ scale: selected ? 1.018 : 1, backgroundColor: selected ? "#F5FAFD" : "#FFFFFF" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex w-full items-center gap-3 border-b border-[#E8EFF1] px-4 py-4 text-left last:border-b-0 ${selected ? "relative z-10 rounded-[8px] border border-[#BFD9E8] shadow-[0_12px_30px_rgba(49,95,137,0.12)]" : "hover:bg-[#FBFDFE]"}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#F1F6F8] text-[#315F89]"><FileText className="h-4 w-4" strokeWidth={1.7} /></span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold tracking-tight text-[#273239]">{row.record}</span>
          <StatusPill tone={row.tone}>{row.status}</StatusPill>
        </span>
        <span className="mt-1 block text-[10px] leading-4 text-[#74828A]">{row.source} · {row.detail}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2"><span className="text-[13px] font-semibold tracking-tight text-[#182026]">{row.amount}</span><ChevronRight className={`h-4 w-4 text-[#8DA0AA] transition-transform ${selected ? "translate-x-0.5" : "group-hover:translate-x-0.5"}`} /></span>
    </motion.button>
  );
}

export default function Moonshots() {
  const reducedMotion = useReducedMotion() ?? false;
  const [stage, setStage] = useState<InspectionStage>("overview");
  const [selectedId, setSelectedId] = useState("settlement");
  const viewportRef = useRef<HTMLDivElement>(null);
  const selected = evidenceRows.find((row) => row.id === selectedId) ?? evidenceRows[0];

  const inspectRow = (id: string) => {
    setSelectedId(id);
    setStage("focus");
    if (reducedMotion) {
      setStage("expanded");
      return;
    }
    window.setTimeout(() => setStage("zoomed"), 560);
    window.setTimeout(() => {
      setStage("scrolling");
      window.setTimeout(() => viewportRef.current?.scrollTo({ top: 120, behavior: "smooth" }), 40);
    }, 1500);
    window.setTimeout(() => {
      setStage("retracting");
      window.setTimeout(() => viewportRef.current?.scrollTo({ top: 0, behavior: "smooth" }), 40);
    }, 2350);
    window.setTimeout(() => setStage("expanded"), 2950);
  };

  const runInspection = () => inspectRow("settlement");

  return (
    <main className="min-h-screen bg-[#F7F9FA] font-google-sans text-[#182026]">
      <header className="flex h-16 items-center justify-between border-b border-[#DCE5EA] bg-white px-5 sm:px-8">
        <div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#18191A] text-[12px] font-semibold text-white">M</div><span className="brand-wordmark text-[17px] text-[#18191A]">Margin</span><span className="hidden text-[11px] text-[#9AA7B0] sm:inline">· Interaction lab</span></div>
        <div className="flex items-center gap-3 text-[11px] text-[#73828B]"><Search className="h-4 w-4" strokeWidth={1.7} /><span className="hidden sm:inline">Moonshots / Inspection prototype</span></div>
      </header>

      <div className="mx-auto w-full max-w-[1280px] px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#607887]">Scene 0 interaction study</p><h1 className="mt-2 text-[25px] font-semibold tracking-tight text-[#18191A] sm:text-[32px]">Inspect the number before you trust it.</h1><p className="mt-2 max-w-[700px] text-[12px] leading-5 text-[#66737F]">A controlled zoom follows the material record behind a reported recovery, opens the connected evidence, and returns Finance to the full position.</p></div>
          <div className="flex items-center gap-2"><span className="rounded-full bg-[#EAF4ED] px-2.5 py-1.5 text-[10px] font-semibold text-[#3F6B4E]">Read-only</span><button type="button" onClick={runInspection} className="rounded-[7px] bg-[#18191A] px-3.5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-black">Run inspection</button></div>
        </div>

        <div className="relative overflow-hidden rounded-[12px] border border-[#DCE5EA] bg-white shadow-[0_18px_50px_rgba(37,49,58,0.08)]">
          <div className="flex h-12 items-center justify-between border-b border-[#E5ECEF] px-4 sm:px-6"><div className="flex items-center gap-2 text-[11px] font-semibold text-[#303A40]"><CircleDot className="h-4 w-4 text-[#315F89]" strokeWidth={1.8} />Financial question · Case 1842</div><span className="text-[10px] text-[#8A99A3]">Avenrow Commerce Group · Q1 2026</span></div>
          <div ref={viewportRef} className="relative h-[560px] overflow-auto bg-white p-4 sm:p-7 lg:p-10">
            <motion.div aria-hidden="true" className="pointer-events-none absolute z-30" animate={{ left: cursorPosition[stage].left, top: cursorPosition[stage].top, opacity: stage === "expanded" || stage === "retracting" ? 0 : 1 }} transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}><MousePointer2 className="h-7 w-7 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} />{stage === "focus" || stage === "zoomed" ? <motion.span initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.3, 1.8] }} transition={{ duration: 0.65 }} className="absolute -left-2 -top-2 h-9 w-9 rounded-full border border-[#0B74DE]/55" /> : null}</motion.div>
            <motion.div animate={{ scale: stage === "zoomed" || stage === "scrolling" ? 3.4 : 1, x: stage === "zoomed" || stage === "scrolling" ? -112 : 0, y: stage === "zoomed" || stage === "scrolling" ? -78 : 0 }} transition={{ duration: reducedMotion ? 0 : stage === "zoomed" ? 0.95 : 0.62, ease: [0.22, 1, 0.36, 1] }} className={`origin-[63%_53%] ${stage === "zoomed" || stage === "scrolling" ? "pb-56" : ""}`}>
              <div className="grid gap-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.45fr)]">
                <section className="rounded-[9px] border border-[#DCE5EA] bg-[#FBFDFE] p-5 sm:p-6"><div className="flex items-start justify-between gap-3 border-b border-[#E5ECEF] pb-4"><div><p className="text-[10px] font-semibold text-[#607887]">Reported recovery</p><p className="mt-1 text-[29px] font-semibold tracking-tight text-[#18191A]">$42,800</p></div><StatusPill tone="amber">Unverified</StatusPill></div><div className="mt-5 space-y-3 text-[11px]"><div className="flex justify-between gap-4"><span className="text-[#7B8991]">Verified settlement</span><span className="font-semibold text-[#182026]">$6,900</span></div><div className="flex justify-between gap-4"><span className="text-[#7B8991]">Open offset window</span><span className="font-semibold text-[#94663A]">$1,500</span></div><div className="flex justify-between gap-4"><span className="text-[#7B8991]">Ledger treatment</span><span className="font-semibold text-[#182026]">$8,400</span></div></div><div className="mt-6 border-t border-[#E5ECEF] pt-4"><p className="text-[10px] font-semibold text-[#607887]">Current position</p><p className="mt-1 text-[12px] leading-5 text-[#4D5B62]">The reported value is not yet a closeable financial position.</p></div></section>
                <section className="min-w-0 rounded-[9px] border border-[#DCE5EA] bg-white"><div className="flex items-center justify-between border-b border-[#E5ECEF] px-4 py-4 sm:px-5"><div><p className="text-[10px] font-semibold text-[#607887]">Connected evidence</p><h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#18191A]">Records behind the number</h2></div><span className="text-[10px] font-semibold text-[#315F89]">3 linked</span></div><div className="p-2">{evidenceRows.map((row) => <EvidenceRowView key={row.id} row={row} selected={row.id === selectedId && stage !== "overview"} onSelect={() => inspectRow(row.id)} />)}</div></section>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5ECEF] pt-4"><p className="text-[10px] text-[#7B8991]">Click a record to inspect the source relationship.</p><span className="text-[10px] font-semibold text-[#3F6B4E]">No writes or submissions</span></div>
            </motion.div>

            <AnimatePresence>
              {stage === "expanded" ? <motion.aside initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 28 }} transition={{ duration: reducedMotion ? 0 : 0.35 }} className="absolute inset-x-4 bottom-4 z-20 rounded-[9px] border border-[#BFD9E8] bg-white p-4 shadow-[0_18px_45px_rgba(49,95,137,0.16)] sm:inset-x-auto sm:right-7 sm:top-7 sm:w-[330px] sm:bottom-auto"><div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-semibold text-[#607887]">Source inspection</p><h3 className="mt-1 text-[14px] font-semibold tracking-tight text-[#18191A]">{selected.record}</h3></div><button type="button" onClick={() => setStage("overview")} aria-label="Close inspection" className="rounded-[5px] p-1 text-[#7B8991] transition hover:bg-[#F1F6F8] hover:text-[#182026]"><X className="h-4 w-4" /></button></div><div className="mt-4 space-y-2 border-y border-[#E5ECEF] py-3 text-[11px]"><div className="flex justify-between gap-3"><span className="text-[#7B8991]">Observed amount</span><span className="font-semibold text-[#182026]">{selected.amount}</span></div><div className="flex justify-between gap-3"><span className="text-[#7B8991]">Record status</span><span className="font-semibold text-[#3F6B4E]">{selected.status}</span></div><div className="flex justify-between gap-3"><span className="text-[#7B8991]">Relationship</span><span className="font-semibold text-[#315F89]">Linked to Case 1842</span></div></div><p className="text-[11px] leading-5 text-[#59686F]">{selected.detail} This is the source-level explanation behind the position, not a replacement for the complete evidence trail.</p><div className="mt-4 flex items-center justify-between gap-3"><span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#3F6B4E]"><Check className="h-3.5 w-3.5" />Linked record highlighted</span><button type="button" onClick={() => setStage("overview")} className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#315F89] hover:text-[#1F4B70]"><ArrowLeft className="h-3.5 w-3.5" />Return to workspace</button></div></motion.aside> : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
