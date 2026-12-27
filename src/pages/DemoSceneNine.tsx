import { Check, ClipboardCheck, Download, FileText, Mail, Search, Share2, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

type ViewKey = "finance" | "operations" | "provider" | "executive" | "ledger";

const views: Array<{ key: ViewKey; label: string; detail: string }> = [
  { key: "finance", label: "Finance position", detail: "Draft amount classification and open-item state" },
  { key: "operations", label: "Operations action list", detail: "Owners, actions, and unresolved dependencies" },
  { key: "provider", label: "Provider verification record", detail: "Evidence requests and verification lineage" },
  { key: "executive", label: "Executive summary", detail: "The conclusion without the reconstruction work" },
  { key: "ledger", label: "Evidence ledger", detail: "Source-by-source record history" },
];

const recordFields = [
  ["Question examined", "Validate the provider-reported reimbursement position for inventory — Q1"],
  ["Review boundary", "Avenrow Commerce Group · Amazon US · Q1 2026 · Read-only · Scope"],
  ["Evidence types", "Illustrative only: provider · settlement · inventory movement · case history · payout records · accounting ledger"],
  ["Evidence lineage", "Inventory event → Amazon case → provider report → settlement line → payout → reversal check → ledger"],
  ["State history", "Reported → classified; paid status supported; open items remain unresolved"],
  ["Amount classification", "$31,400 paid and reconciled · $4,200 approved, payment not verified · $3,600 reversed or offset"],
  ["Owner", "Margin owns evidence continuity and payout tracing; customer finance owns ledger treatment"],
  ["Requested work", "Trace proposed $4,200 payout; approval, payment, and closure remain unverified"],
  ["Unresolved items", "$2,100 incomplete evidence · $4,200 payment not verified · $6,300 open position within the $42,800 baseline"],
  ["Closure conditions", "Supporting payout evidence, settlement match, reversal check, and reviewed ledger treatment"],
];

const viewNotes: Record<ViewKey, { heading: string; rows: Array<[string, string]> }> = {
  finance: {
    heading: "Finance position",
    rows: [["Use this view for", "Period close, controller review, and the accounting record"], ["Focus", "Amount classification and closure conditions"], ["Conclusion", "The draft position remains $31,400 paid and reconciled with defined unresolved items." ]],
  },
  operations: {
    heading: "Operations action list",
    rows: [["Use this view for", "Assigning the remaining work without rebuilding the investigation"], ["Focus", "Owners, approved actions, and dependencies"], ["Conclusion", "The same position remains; only the handoff emphasis changes." ]],
  },
  provider: {
    heading: "Provider verification record",
    rows: [["Use this view for", "A provider conversation or verification follow-up"], ["Focus", "Evidence lineage and the specific records behind each state"], ["Conclusion", "Provider approval is retained as history, while payment state is supported separately." ]],
  },
  executive: {
    heading: "Executive summary",
    rows: [["Use this view for", "Leadership review and a concise decision record"], ["Focus", "What is supported, what remains open, and why"], ["Conclusion", "The draft position shows unresolved items; closure is not asserted here." ]],
  },
  ledger: {
    heading: "Evidence ledger",
    rows: [["Use this view for", "A source-by-source audit trail"], ["Focus", "Source records, state history, and treatment"], ["Conclusion", "Every preview shows the same demo financial position here." ]],
  },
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

function SceneHeader({ ready, reducedMotion }: { ready: boolean; reducedMotion: boolean }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Position record</h1>
        </div>
        <motion.div
          animate={ready ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {ready ? "Draft for review" : "Building the preview"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[800px] text-[12px] leading-5 text-[#77797A]">This draft preview carries the same position across finance, operations, providers, and leadership without asserting any persistence, export, or final sign-off.</p>
    </div>
  );
}

function RecordField({ label, value, index, visible, reducedMotion }: { label: string; value: string; index: number; visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 7 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 7 }}
      transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.035 }}
      className="border-b border-[#EDF0F0] py-3 last:border-b-0"
    >
      <p className="text-[10px] text-[#929596]">{label}</p>
      <p className="mt-1 text-[12px] leading-5 tracking-tight text-[#444748]">{value}</p>
    </motion.div>
  );
}

function PositionRecord({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[8px] border border-[#CBDCE7] bg-white px-5 py-5 sm:px-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E7EDF0] pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF5FA] text-[#4D7894]"><FileText className="h-[17px] w-[17px]" strokeWidth={1.7} /></div>
          <div>
            <p className="text-[11px] text-[#648094]">Draft preview</p>
            <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#222526]">Financial Position Record</h2>
            <p className="mt-1 text-[11px] text-[#858889]">Inventory reimbursement — Q1 · Draft preview with unresolved items</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-[#CFE3D5] bg-[#F8FCF9] px-2.5 py-1 text-[10px] text-[#4A7D5A]"><Check className="h-3 w-3" strokeWidth={2} /> Draft</div>
      </div>
      <div className="mt-2 grid gap-x-8 lg:grid-cols-2">
        {recordFields.map(([label, value], index) => <RecordField key={label} label={label} value={value} index={index} visible={visible} reducedMotion={reducedMotion} />)}
      </div>
      <div className="mt-4 border-t border-[#DCEBDF] bg-[#F8FCF9] px-4 py-3.5">
        <p className="text-[10px] text-[#5E8068]">Position summary</p>
        <p className="mt-1 text-[14px] font-semibold tracking-tight text-[#45684E]">$31,400 is supported as paid and reconciled. Defined unresolved items remain visible rather than being collapsed into the result.</p>
      </div>
    </motion.section>
  );
}

function ViewSwitcher({ visible, selected, onSelect, reducedMotion }: { visible: boolean; selected: ViewKey; onSelect: (view: ViewKey) => void; reducedMotion: boolean }) {
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: reducedMotion ? 0 : 0.4 }}
      className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECECEC] pb-4">
        <div>
          <p className="text-[11px] text-[#969797]">Preview views by role</p>
          <h2 className="mt-1 text-[14px] font-semibold tracking-tight text-[#2D2F30]">Choose a view without changing the position</h2>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#77797A]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> One position preview</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {views.map((view) => {
          const active = selected === view.key;
          return (
            <button
              key={view.key}
              type="button"
              onClick={() => onSelect(view.key)}
              aria-pressed={active}
              className={`rounded-[6px] border px-3 py-2 text-left transition-colors ${active ? "border-[#ABC7DB] bg-[#F1F7FB] text-[#315F89]" : "border-[#E2E2E2] bg-white text-[#666869] hover:border-[#C7D2D7]"}`}
            >
              <span className="block text-[11px] font-medium tracking-tight">{view.label}</span>
              <span className="mt-1 block text-[10px] leading-4 text-[#8B8D8E]">{view.detail}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECECEC] pt-4">
        <p className="text-[11px] text-[#77797A]">Selected view: <span className="font-medium text-[#3D4041]">{views.find((view) => view.key === selected)?.label}</span></p>
        <div className="flex gap-2">
          <button type="button" disabled className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#A0A3A4]"><Download className="h-3.5 w-3.5" strokeWidth={1.7} /> Export unavailable</button>
          <button type="button" disabled className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#A0A3A4]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Sharing unavailable</button>
        </div>
      </div>
    </motion.section>
  );
}

function ViewDetail({ selected, visible, reducedMotion }: { selected: ViewKey; visible: boolean; reducedMotion: boolean }) {
  const note = viewNotes[selected];
  return (
    <AnimatePresence mode="wait">
      {visible ? (
        <motion.section
          key={selected}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
          className="border-b border-[#DCE3E7] py-4"
        >
          <div className="flex items-center gap-2 border-b border-[#DCE3E7] pb-3"><ClipboardCheck className="h-4 w-4 text-[#5A61B9]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">{note.heading}</h2></div>
          <div className="mt-1 grid gap-x-8 sm:grid-cols-3">
            {note.rows.map(([label, value]) => <div key={label} className="border-b border-[#E9E9F2] py-3 last:border-b-0"><p className="text-[10px] text-[#777BAE]">{label}</p><p className="mt-1 text-[11px] leading-5 text-[#5D6087]">{value}</p></div>)}
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function ExecutiveTruthBlock({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  const cards = [
    { label: "Recognizable & reconciled cash", amount: "$31,400", share: "73.4%", tone: "green", detail: "Backed by connected reimbursement, settlement payout, and ledger evidence. Safe for Q1 close recognition and fee-basis validation." },
    { label: "Held off close · active open exposure", amount: "$6,300", share: "14.7%", tone: "amber", detail: "$4,200 payment unverified under the authorized 5-day trace + $2,100 blocked by missing evidence. Excluded from Q1 close until established." },
    { label: "Excluded / netted out of recovery", amount: "$5,100", share: "11.9%", tone: "slate", detail: "$3,600 reversed or offset for Finance treatment + $1,500 closed with documented no-action rationale." },
  ] as const;
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: reducedMotion ? 0 : 0.4 }} className="mt-7" aria-labelledby="executive-truth-title">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#DCE3E7] pb-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#68777F]">Controller’s executive truth</p><h2 id="executive-truth-title" className="mt-1 text-[18px] font-semibold tracking-tight text-[#222526]">What this record settles immediately</h2></div><span className="text-[11px] font-semibold tabular-nums text-[#59676F]">$42,800 = 100% accounted for</span></div>
      <div className="overflow-hidden border-y border-[#C9D2D6]">
        <div className="hidden grid-cols-[minmax(0,1.15fr)_110px_64px_minmax(0,1.8fr)] gap-4 border-b border-[#C9D2D6] py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#758087] sm:grid"><span>Classification</span><span className="text-right">Amount</span><span className="text-right">Share</span><span>Q1 treatment and basis</span></div>
        {cards.map((card) => <article key={card.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 border-b border-[#E7EBED] py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,1.15fr)_110px_64px_minmax(0,1.8fr)] sm:items-center sm:gap-4">
          <p className="text-[11px] font-semibold leading-4 text-[#36434A]">{card.label}</p>
          <p className="text-right text-[17px] font-semibold tabular-nums tracking-tight text-[#26353D] sm:text-right">{card.amount}</p>
          <p className="col-start-2 row-start-2 text-right text-[10px] font-medium tabular-nums text-[#758087] sm:col-start-auto sm:row-start-auto sm:text-right">{card.share}</p>
          <p className="col-span-2 text-[10px] leading-4 text-[#59676F] sm:col-span-1">{card.detail}</p>
        </article>)}
      </div>
      <p className="mt-4 border-l-2 border-[#73838B] pl-3 text-[12px] font-semibold leading-5 tracking-tight text-[#343637]">Every dollar is accounted for. Not every dollar is recognized as recovered cash.</p>
    </motion.section>
  );
}

const reconciliationRows = [
  ["Paid & reconciled", "$31,400", "73.4%", "Reimbursement + settlement payout + GL entry aligned", "Close-ready · validated for Q1 recognition and vendor fee basis", "Closed / reconciled · no further action"],
  ["Approved, payment unverified", "$4,200", "9.8%", "Approval logged; settlement and bank clearing unconfirmed", "Held off close · do not book as cash or pay commission yet", "Margin · 5-day payout trace authorized"],
  ["Reversed or offset", "$3,600", "8.4%", "Subsequent inventory movement or settlement clawback", "Net reduction · post offset adjustment before Q1 close", "Customer Finance · GL adjustment"],
  ["Incomplete evidence", "$2,100", "4.9%", "Missing one settlement payout period and unit breakdown", "Held off close · quarantined until source file arrives", "Customer Operations · supply records in 5 days"],
  ["No action justified", "$1,500", "3.5%", "Tested across inbound, receiving, and ledger; no claim basis", "Excluded · closed with audit rationale; reopens only on new proof", "Closed with rationale"],
];

function ReconciliationLedger({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <motion.section initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: reducedMotion ? 0 : 0.4 }} className="mt-8" aria-labelledby="reconciliation-ledger-title">
      <div className="border-t-2 border-[#AABBC5] py-4"><p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#648094]">Baseline review preview</p><h2 id="reconciliation-ledger-title" className="mt-1 text-[17px] font-semibold tracking-tight text-[#222526]">Each classification states its displayed treatment, owner, and next gate clearly</h2><p className="mt-2 text-[11px] leading-5 text-[#68757B]">Displayed categories sum arithmetically to the provider-reported baseline. These classifications are not additional exposure; they are the controlled treatment of the same $42,800 baseline.</p></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[980px] border-collapse text-left"><thead className="border-b border-[#AABBC5] text-[9px] text-[#6D7B83]"><tr><th className="px-4 py-3 font-semibold">Classification</th><th className="px-3 py-3 text-right font-semibold">Amount</th><th className="px-3 py-3 text-right font-semibold">Share</th><th className="px-3 py-3 font-semibold">Evidence type & trail</th><th className="px-3 py-3 font-semibold">Q1 status & current treatment</th><th className="px-4 py-3 font-semibold">Owner & next gate</th></tr></thead><tbody>{reconciliationRows.map((row) => <tr key={row[0]} className="border-t border-[#E4E9EC] align-top"><td className="px-4 py-3 text-[11px] font-semibold text-[#343637]">{row[0]}</td><td className="px-3 py-3 text-right text-[12px] font-semibold text-[#315F89]">{row[1]}</td><td className="px-3 py-3 text-right text-[11px] text-[#68757B]">{row[2]}</td><td className="px-3 py-3 text-[10px] leading-4 text-[#59676F]">{row[3]}</td><td className="px-3 py-3 text-[10px] leading-4 text-[#59676F]">{row[4]}</td><td className="px-4 py-3 text-[10px] leading-4 font-medium text-[#4D5A61]">{row[5]}</td></tr>)}</tbody><tfoot><tr className="border-t-2 border-[#AABBC5]"><td className="px-4 py-3 text-[11px] font-semibold text-[#222526]">Provider-reported baseline total</td><td className="px-3 py-3 text-right text-[12px] font-semibold text-[#315F89]">$42,800</td><td className="px-3 py-3 text-right text-[11px] font-semibold text-[#315F89]">100%</td><td className="px-3 py-3 text-[10px] text-[#59676F]">Source samples previewed here</td><td className="px-3 py-3 text-[10px] font-semibold text-[#45684E]">$31,400 defensible · $6,300 open hold · $5,100 excluded</td><td className="px-4 py-3 text-[10px] font-medium text-[#4D5A61]">Draft reference shown only · MRG-FPR-1842-Q1</td></tr></tfoot></table></div>
      <p className="mt-3 border-t border-[#DCE3E7] pt-3 text-[11px] font-medium leading-5 text-[#59676F]">These classifications are not additional exposure. They are the controlled treatment of the same $42,800 baseline.</p>
    </motion.section>
  );
}

function DecisionBoundary() {
  return (
    <section className="mt-8" aria-labelledby="position-decision-title">
      <div className="border-t border-[#C9D2D6] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#68777F]">Decision boundary</p><h2 id="position-decision-title" className="mt-1 text-[16px] font-semibold tracking-tight text-[#343637]">What Finance can safely conclude now</h2></div>
      <div className="mt-4 overflow-hidden border-y border-[#C9D2D6]">
        <div className="hidden grid-cols-[110px_110px_minmax(0,1fr)] gap-4 border-b border-[#C9D2D6] py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#758087] sm:grid"><span>Treatment</span><span className="text-right">Amount</span><span>Finance conclusion</span></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-b border-[#E7EBED] py-3.5 sm:grid-cols-[110px_110px_minmax(0,1fr)] sm:items-center sm:gap-4"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#59676F]">Recognize</p><p className="text-right text-[17px] font-semibold tabular-nums tracking-tight text-[#26353D]">$31,400</p><p className="col-span-2 text-[10px] leading-4 text-[#59676F] sm:col-span-1">$31,400 is supported as paid and reconciled for Q1 recognition and fee-basis validation.</p></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[110px_110px_minmax(0,1fr)] sm:items-center sm:gap-4"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#59676F]">Hold</p><p className="text-right text-[17px] font-semibold tabular-nums tracking-tight text-[#26353D]">$6,300</p><p className="col-span-2 text-[10px] leading-4 text-[#59676F] sm:col-span-1">$6,300 remains outside the closeable position until payout or missing evidence is established.</p></div>
      </div>
      <div className="mt-4 grid gap-x-6 gap-y-1 border-t border-[#E7EBED] py-4 sm:grid-cols-[150px_minmax(0,1fr)]"><p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#758087]">Change condition</p><p className="text-[10px] leading-5 text-[#59676F]">This draft changes only when payout, settlement, reversal, ledger, or source evidence changes the classification itself.</p></div>
    </section>
  );
}

function HandoffCards({ visible, selected, onSelect, reducedMotion }: { visible: boolean; selected: ViewKey; onSelect: (view: ViewKey) => void; reducedMotion: boolean }) {
  return <motion.section initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: reducedMotion ? 0 : 0.4 }} className="mt-8 border-t border-[#DCE3E7] pt-4" aria-labelledby="handoff-views-title"><div className="mb-3 flex flex-wrap items-end justify-between gap-3"><div><p className="text-[10px] font-semibold text-[#777BAE]">Role-based handoff views</p><h2 id="handoff-views-title" className="mt-1 text-[16px] font-semibold tracking-tight text-[#343637]">One draft view, tailored to each room</h2></div><span className="text-[10px] text-[#68757B]">Changing the view does not change the position.</span></div><div role="tablist" aria-label="Role-specific record views" className="flex flex-wrap border-y border-[#DCE3E7]">{views.map((view) => <button key={view.key} type="button" role="tab" onClick={() => onSelect(view.key)} aria-selected={selected === view.key} aria-pressed={selected === view.key} className={`min-w-[150px] flex-1 border-b-2 px-3 py-3 text-left transition-colors ${selected === view.key ? "border-[#315F89] text-[#315F89]" : "border-transparent text-[#4D5A61] hover:border-[#C7D2D7]"}`}><span className="block text-[11px] font-semibold">{view.label}</span><span className="mt-1 block text-[10px] leading-4 text-[#7A8387]">{view.key === "finance" ? "Supported/open preview and evidence-category index" : view.key === "executive" ? "What is supported, still open, and not established here" : view.key === "provider" ? "Provider claim and source-evidence follow-up" : view.key === "operations" ? "Owners and open evidence needs" : "Draft lineage shows categories only"}</span></button>)}</div></motion.section>;
}

const recordHistory = ["Reported", "Examined", "Connected", "Classified", "Draft", "Ownership", "Approval", "Pending", "Preview"];
const historyDetails = [recordFields[0], recordFields[1], recordFields[3], recordFields[5], recordFields[4], recordFields[6], recordFields[7], recordFields[8], recordFields[2]];

function RecordTimeline({ selectedIndex, onSelect }: { selectedIndex: number; onSelect: (index: number) => void }) {
  const [label, detail] = historyDetails[selectedIndex];
  return (
    <section className="mt-8 border-t border-[#DCE3E7] pt-4" aria-labelledby="record-lineage-title">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#77797A]">Lineage shown in preview</p><h2 id="record-lineage-title" className="mt-1 text-[15px] font-semibold tracking-tight text-[#343637]">Draft view shown without source reconstruction</h2></div><span className="text-[10px] text-[#68757B]">Current draft · source lineage shown</span></div>
      <div className="mt-4 flex w-full items-start overflow-x-auto border-y border-[#DCE3E7] py-3">{recordHistory.map((item, index) => <div key={item} className="flex min-w-max flex-1 items-center"><button type="button" aria-pressed={selectedIndex === index} onClick={() => onSelect(index)} className={`border-b-2 px-2 pb-2 text-[10px] font-medium transition-colors ${selectedIndex === index ? "border-[#315F89] text-[#315F89]" : "border-transparent text-[#718087] hover:text-[#315F89]"}`}>{item}</button>{index < recordHistory.length - 1 ? <span className="px-1 text-[#A5AAAC]" aria-hidden="true">→</span> : null}</div>)}</div>
      <div className="grid gap-x-6 gap-y-2 border-b border-[#E8ECEE] py-3 sm:grid-cols-[150px_minmax(0,1fr)]"><p className="text-[10px] font-semibold text-[#68757B]">{label} · {recordHistory[selectedIndex]}</p><p className="text-[11px] leading-5 text-[#59676F]">{detail}</p></div>
      <p className="mt-4 text-[11px] leading-5 text-[#68757B]">This draft shows only synthetic demo position, evidence categories, owners, and unresolved items. Role views remain previews only; export, sharing, and persistence are unavailable.</p>
    </section>
  );
}

function RecordFooter({ ready }: { ready: boolean }) {
  return (
    <footer className="mt-8 border-t-2 border-[#AABBC5] py-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#68757B]">Financial Position Record · Draft</p><p className="mt-2 text-[10px] leading-5 text-[#68757B]">Draft ref: MRG-FPR-1842-Q1 · Preview: v1 · Status: {ready ? "Review draft" : "Building the position"}</p><p className="text-[10px] leading-5 text-[#68757B]">Source lineage: Shown · Controller sign-off: Pending</p></div><div className="flex flex-wrap gap-2"><button type="button" disabled className="inline-flex items-center gap-1.5 border border-[#DADADA] px-3 py-2 text-[10px] text-[#A0A3A4]"><Download className="h-3.5 w-3.5" strokeWidth={1.7} /> Packet export unavailable</button><button type="button" disabled className="inline-flex items-center gap-1.5 border border-[#DADADA] px-3 py-2 text-[10px] text-[#A0A3A4]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Sharing unavailable now</button></div></div>
    </footer>
  );
}

function EmbeddedRecordWorkspace() {
  const flow = useDemoFlow();
  const [selected, setSelected] = useState<ViewKey>("finance");
  const [selectedStage, setSelectedStage] = useState(recordHistory.length - 1);
  const ready = flow.currentScene >= 9;

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Position record</h1><p className="mt-2 text-[11px] font-medium tracking-tight text-[#59676F]">Avenrow Commerce Group (US) · Amazon US · January 1–March 31 · Baseline claim: $42,800</p></div><span className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold ${ready ? "border-[#CFE3D5] bg-[#EAF4ED] text-[#3F6B4E]" : "border-[#D9E3E9] bg-[#F5F8FA] text-[#577383]"}`}>{ready ? "Review draft · v1" : "Building the position"}</span></div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-[#68757B]"><span className="font-semibold text-[#45684E]">Draft</span><span>Source record sample shown</span><span>Controller sign-off pending</span><span>Illustrative evidence sequence</span></div>
            <div className="mt-4 flex flex-wrap gap-2"><button type="button" disabled className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#565859]"><Download className="h-3.5 w-3.5" strokeWidth={1.7} /> Packet export unavailable</button><button type="button" disabled className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#565859]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Sharing unavailable now</button></div>
          </header>
          <p className="mt-5 max-w-[900px] text-[14px] font-medium leading-6 tracking-tight text-[#343637]">This record converts the provider’s claim into a defensible financial stance: what can be recognized, what must remain open, what was excluded, who owns the next gate, and what evidence would change the conclusion.</p>
          <ExecutiveTruthBlock visible={ready} reducedMotion={false} />
          <ReconciliationLedger visible={ready} reducedMotion={false} />
          <DecisionBoundary />
          <HandoffCards visible={ready} selected={selected} onSelect={setSelected} reducedMotion={false} />
          <ViewDetail selected={selected} visible={ready} reducedMotion={false} />
          <RecordTimeline selectedIndex={selectedStage} onSelect={setSelectedStage} />

          <SceneCursorTarget scene={9} targetId="draft-record" label="Build and review the position record" completeLabel="Position record prepared for review"  />
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">This draft position preview is reviewable but not durable. No export, sharing, persistence, or closure is demonstrated in this scene. The customer retains close decisions.</p>
          <RecordFooter ready={ready} />
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneNine({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [stage, setStage] = useState(embedded ? 0 : reducedMotion ? 3 : 0);
  const [selected, setSelected] = useState<ViewKey>("finance");
  const [selectedStage, setSelectedStage] = useState(recordHistory.length - 1);

  useEffect(() => {
    if (embedded) {
      setStage(0);
      return;
    }

    if (reducedMotion) {
      setStage(3);
      return;
    }
    setStage(0);
    const timers = [window.setTimeout(() => setStage(1), 650), window.setTimeout(() => setStage(2), 1450), window.setTimeout(() => setStage(3), 2300)];
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  if (embedded) return <EmbeddedRecordWorkspace />;

  return (
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={9} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <SceneHeader ready={stage >= 3} reducedMotion={reducedMotion} />
            <p className="mt-3 text-[11px] font-medium leading-5 text-[#59676F]">{flow.caseFile.title} · Provider-reported baseline: ${flow.caseFile.reportedAmount.toLocaleString("en-US")} · Avenrow Commerce Group (US) · Amazon US · January 1–March 31</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-y border-[#DCE3E7] py-3"><div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-[#68757B]"><span className="font-semibold text-[#45684E]">Draft</span><span>Synthetic example; no source</span><span>Controller sign-off pending</span><span>Illustrative evidence sequence</span><span className="font-semibold text-[#315F89]">{stage >= 3 ? "Draft preview · v1" : "Building the preview"}</span></div><div className="flex flex-wrap gap-2"><button type="button" disabled className="inline-flex items-center gap-1.5 border border-[#DADADA] px-3 py-2 text-[10px] text-[#A0A3A4]"><Download className="h-3.5 w-3.5" strokeWidth={1.7} /> Packet export unavailable</button><button type="button" disabled className="inline-flex items-center gap-1.5 border border-[#DADADA] px-3 py-2 text-[10px] text-[#A0A3A4]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Sharing unavailable now</button></div></div>
            <p className="mt-5 max-w-[900px] text-[14px] font-medium leading-6 tracking-tight text-[#343637]">This record converts the provider’s claim into a defensible financial stance: what can be recognized, what must remain open, what was excluded, who owns the next gate, and what evidence would change the conclusion.</p>
            <ExecutiveTruthBlock visible={stage >= 1} reducedMotion={reducedMotion} />
            <ReconciliationLedger visible={stage >= 2} reducedMotion={reducedMotion} />
            <DecisionBoundary />
            <HandoffCards visible={stage >= 3} selected={selected} onSelect={setSelected} reducedMotion={reducedMotion} />
            <ViewDetail selected={selected} visible={stage >= 3} reducedMotion={reducedMotion} />
            <RecordTimeline selectedIndex={selectedStage} onSelect={setSelectedStage} />
            {embedded ? (
              <SceneCursorTarget
                scene={9}
                label="Build and review the draft position"
                completeLabel="Draft position ready for review"
                onCommit={() => {
                  setStage(3);
                  setStage(3);
                }}
              />
            ) : null}
            <RecordFooter ready={stage >= 3} />
          </div>
        </div>
      </section>
    </main>
  );
}
