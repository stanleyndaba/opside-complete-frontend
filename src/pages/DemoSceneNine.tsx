import { Check, ClipboardCheck, Download, FileText, Mail, Search, Share2, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

type ViewKey = "finance" | "operations" | "provider" | "executive" | "ledger";

const views: Array<{ key: ViewKey; label: string; detail: string }> = [
  { key: "finance", label: "Finance position", detail: "Final amount classification and closure state" },
  { key: "operations", label: "Operations action list", detail: "Owners, actions, and unresolved dependencies" },
  { key: "provider", label: "Provider verification record", detail: "Evidence requests and verification lineage" },
  { key: "executive", label: "Executive summary", detail: "The conclusion without the reconstruction work" },
  { key: "ledger", label: "Evidence ledger", detail: "Source-by-source record history" },
];

const recordFields = [
  ["Question examined", "Validate the provider-reported reimbursement position for inventory — Q1"],
  ["Review boundary", "Seller account A · Amazon US · January 1–March 31 · Read-only"],
  ["Source records", "Provider report · settlement records · inventory movement · case history · payout records · accounting ledger"],
  ["Evidence lineage", "Inventory event → Amazon case → provider report → settlement line → payout → reversal check → ledger"],
  ["State history", "Reported → approved → payment verified → reconciled; one item remains unresolved"],
  ["Amount classification", "$31,400 paid and reconciled · $4,200 approved, payment not verified · $3,600 reversed or offset"],
  ["Owner", "Margin owns evidence continuity and payout tracing; customer finance owns ledger treatment"],
  ["Approved actions", "Trace the defined $4,200 position and maintain the follow-up record"],
  ["Unresolved items", "$2,100 incomplete evidence · $6,300 remaining unresolved"],
  ["Closure conditions", "Supporting payout evidence, settlement match, reversal check, and reviewed ledger treatment"],
];

const viewNotes: Record<ViewKey, { heading: string; rows: Array<[string, string]> }> = {
  finance: {
    heading: "Finance position",
    rows: [["Use this view for", "Period close, controller review, and the accounting record"], ["Focus", "Amount classification and closure conditions"], ["Conclusion", "The recorded position remains $31,400 paid and reconciled with defined unresolved items." ]],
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
    rows: [["Use this view for", "Leadership review and a concise decision record"], ["Focus", "What is supported, what remains open, and why"], ["Conclusion", "The position is supported with unresolved items; closure is not overstated." ]],
  },
  ledger: {
    heading: "Evidence ledger",
    rows: [["Use this view for", "A source-by-source audit trail"], ["Focus", "Source records, state history, and treatment"], ["Conclusion", "Every presentation resolves to the same evidence-backed financial position." ]],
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
          <p className="text-[11px] text-[#969797]">Handoff record</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">The final position is exportable and understandable</h1>
        </div>
        <motion.div
          animate={ready ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {ready ? "Ready for handoff" : "Building the record"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[800px] text-[12px] leading-5 text-[#77797A]">The established position must survive handoffs, so the business can use the same evidence-backed truth across finance, operations, providers, and leadership.</p>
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
            <p className="text-[11px] text-[#648094]">Canonical record</p>
            <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#222526]">Financial Position Record</h2>
            <p className="mt-1 text-[11px] text-[#858889]">Inventory reimbursement — Q1 · Position established with unresolved items</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-[#CFE3D5] bg-[#F8FCF9] px-2.5 py-1 text-[10px] text-[#4A7D5A]"><Check className="h-3 w-3" strokeWidth={2} /> Evidence-backed</div>
      </div>
      <div className="mt-2 grid gap-x-8 lg:grid-cols-2">
        {recordFields.map(([label, value], index) => <RecordField key={label} label={label} value={value} index={index} visible={visible} reducedMotion={reducedMotion} />)}
      </div>
      <div className="mt-4 border-t border-[#DCEBDF] bg-[#F8FCF9] px-4 py-3.5">
        <p className="text-[10px] text-[#5E8068]">Final outcome</p>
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
          <p className="text-[11px] text-[#969797]">Export and share views</p>
          <h2 className="mt-1 text-[14px] font-semibold tracking-tight text-[#2D2F30]">Choose the handoff without changing the position</h2>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#77797A]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Same underlying truth</div>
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
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#565859]"><Download className="h-3.5 w-3.5" strokeWidth={1.7} /> Export view</button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#DADADA] px-3 py-2 text-[11px] text-[#565859]"><Share2 className="h-3.5 w-3.5" strokeWidth={1.7} /> Share record</button>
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
          className="rounded-[8px] border border-[#DADBE8] bg-[#FAFAFF] px-5 py-5 sm:px-6"
        >
          <div className="flex items-center gap-2 border-b border-[#E5E5F1] pb-4"><ClipboardCheck className="h-4 w-4 text-[#5A61B9]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">{note.heading}</h2></div>
          <div className="mt-1 grid gap-x-8 lg:grid-cols-3">
            {note.rows.map(([label, value]) => <div key={label} className="border-b border-[#E9E9F2] py-3 last:border-b-0"><p className="text-[10px] text-[#777BAE]">{label}</p><p className="mt-1 text-[11px] leading-5 text-[#5D6087]">{value}</p></div>)}
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

export default function DemoSceneNine({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [stage, setStage] = useState(embedded ? 0 : reducedMotion ? 3 : 0);
  const [selected, setSelected] = useState<ViewKey>("finance");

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

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={9} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <SceneHeader ready={stage >= 3} reducedMotion={reducedMotion} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-[#E4E4E4] bg-white px-4 py-3 text-[11px] text-[#686A6B]">
              <span className="font-medium text-[#343637]">{flow.caseFile.title}</span>
              <span>Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong></span>
            </div>
            <div className="mt-5 space-y-5">
              <PositionRecord visible={stage >= 1} reducedMotion={reducedMotion} />
              <ViewSwitcher visible={stage >= 2} selected={selected} onSelect={setSelected} reducedMotion={reducedMotion} />
              <ViewDetail selected={selected} visible={stage >= 3} reducedMotion={reducedMotion} />
            </div>
            {embedded ? (
              <SceneCursorTarget
                scene={9}
                label="Build and export the durable record"
                completeLabel="Durable record built and exported"
                onCommit={() => {
                  setStage(3);
                  flow.markExported();
                }}
              />
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
