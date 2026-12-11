import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Files, Layers3, ListChecks, Search } from "lucide-react";
import { DemoTestsShell } from "@/pages/DemoTests";
import { ScaledDemoStage } from "@/components/landing/ScaledDemoStage";

type EvidenceItem = {
  kind: string;
  title: string;
  subtitle: string;
  file: string;
  confidence: string;
  detail: string;
  source: string;
  connection: string;
};

const matchedDocuments: EvidenceItem[] = [
  {
    kind: "shipment",
    title: "expected inbound · ShipmentPlan-FBA18QZ7M4K2.json",
    subtitle: "Role: expected treatment · Amazon SP-API source run NTH-US-Q1-2026-0904 · 48 units · Amazon US FBA",
    file: "ShipmentPlan-FBA18QZ7M4K2.json",
    confidence: "0.99",
    detail: "API snapshot establishing shipment identity, expected quantity, SKU, ASIN, fulfillment node ONT8, carton structure, and the source timestamp used for the control record.",
    source: "Source population: Amazon SP-API · run NTH-US-Q1-2026-0904 · shipment FBA18QZ7M4K2 · parsed · identity matched",
    connection: "Role: expected inbound. Establishes what Amazon was expected to receive before the observed outcome is tested.",
  },
  {
    kind: "shipping",
    title: "observed delivery · POD-FBA18QZ7M4K2.pdf",
    subtitle: "Role: delivery occurrence · Southdock Fulfillment · controlled carrier source · Jan 2026",
    file: "POD-FBA18QZ7M4K2.pdf",
    confidence: "0.98",
    detail: "Signed carrier proof of delivery with carton count, ship-from address, destination fulfillment center ONT8, delivery timestamp, and shipment reference.",
    source: "Source population: controlled carrier repository · FBA18QZ7M4K2 · parsed · matched to receiving event",
    connection: "Role: observed delivery. Establishes the inbound event and delivery timing independently of Amazon's receiving result.",
  },
  {
    kind: "invoice",
    title: "valuation basis · INV-2026-1847.pdf",
    subtitle: "Role: commercial valuation basis · Meridian Components · procurement source · USD · $64.75/unit",
    file: "INV-2026-1847.pdf",
    confidence: "0.96",
    detail: "Commercial invoice supporting supplier identity, invoice date, SKU NS-AIR-PURIFIER-3PK, currency, unit cost, and the valuation basis used to calculate supported exposure.",
    source: "Source population: procurement repository · INV-2026-1847 · parsed · supplier and SKU identity confirmed",
    connection: "Role: valuation basis. Converts the six-unit quantity variance into supported $388.50 exposure.",
  },
  {
    kind: "po",
    title: "expected treatment · PO-2026-1847.xlsx",
    subtitle: "Role: procurement expectation · legal entity NTH-US-01 · 48 units · Amazon US",
    file: "PO-2026-1847.xlsx",
    confidence: "0.94",
    detail: "Procurement extract connecting expected quantity, SKU, ASIN, marketplace, agreed unit cost, purchase terms, and receiving expectation to the canonical shipment event.",
    source: "Source population: seller procurement repository · PO-2026-1847 · period Jan 2026 · imported",
    connection: "Role: expected inventory position. Ties commercial terms and inventory expectation to the same event.",
  },
  {
    kind: "receiving",
    title: "observed Amazon outcome · RECEIVE-ONT8-1847.csv",
    subtitle: "Role: Amazon receiving result · ONT8 · control population Q1 2026 · 42 received / 48 expected · 6-unit variance",
    file: "RECEIVE-ONT8-1847.csv",
    confidence: "0.99",
    detail: "Fulfillment-center receiving record showing the six-unit delta at ONT8, with receipt timestamp, shipment identifier, received quantity, and report period tied to the inbound plan.",
    source: "Source population: Amazon FBA receiving records · ONT8 · Jan 2026 · parsed · source run NTH-US-Q1-2026-0904",
    connection: "Role: observed Amazon outcome. Establishes 48 expected versus 42 received; the six-unit position remains unresolved.",
  },
  {
    kind: "inventory",
    title: "subsequent movement · FBA-InventoryMovement-Q1.csv",
    subtitle: "Role: clearing test · Amazon inventory ledger · Q1 2026 · 42,817 rows normalized · source run NTH-US-Q1-2026-0904",
    file: "FBA-InventoryMovement-Q1.csv",
    confidence: "0.93",
    detail: "Inventory movement ledger tested for later receipt, adjustment, transfer, removal, or reimbursement activity that could clear or alter the original receiving variance.",
    source: "Source population: Amazon inventory ledger · report period Q1 2026 · normalized · duplicate check complete",
    connection: "Role: subsequent outcome. No later movement clears the six-unit position before the review cutoff.",
  },
  {
    kind: "settlement",
    title: "financial clearing · SETTLE-2026-Q1.csv",
    subtitle: "Role: settlement evidence · Amazon SP-API · 184,293 rows normalized · USD · source run NTH-US-Q1-2026-0904",
    file: "SETTLE-2026-Q1.csv",
    confidence: "0.97",
    detail: "Settlement population tested for reimbursement credits, reversals, fee adjustments, merchant account identity, settlement period, and any credit attributable to the canonical event.",
    source: "Source population: Amazon SP-API settlement reports · Q1 2026 · 184,293 rows · normalized",
    connection: "Role: financial clearing. No reimbursement credit matched to the six-unit inbound shortage through SETTLE-2026-01-AC7.",
  },
  {
    kind: "reimbursement",
    title: "reimbursement population · Reimbursements-Q1-2026.csv",
    subtitle: "Role: recovery activity check · Amazon reimbursement population · Q1 2026 · source run NTH-US-Q1-2026-0904",
    file: "Reimbursements-Q1-2026.csv",
    confidence: "0.95",
    detail: "Reimbursement report searched by shipment, SKU, ASIN, merchant account, and event period to test whether Amazon already issued, reversed, or partially issued a credit.",
    source: "Source population: Amazon reimbursement reports · Q1 2026 · joined on shipment and SKU",
    connection: "Role: duplicate-recovery control. No existing reimbursement was identified for this event; no duplicate action is permitted.",
  },
  {
    kind: "ledger",
    title: "seller financial position · ERP-Inventory-Variance-Q1.xlsx",
    subtitle: "Role: ledger comparison · legal entity NTH-US-01 · inventory variance account · USD",
    file: "ERP-Inventory-Variance-Q1.xlsx",
    confidence: "0.91",
    detail: "ERP extract used to compare the operational quantity variance with the seller's inventory and fulfillment-variance accounts. Period mapping and currency basis were confirmed.",
    source: "Source population: ERP inventory extract · Q1 2026 · imported · account mapping confirmed",
    connection: "Role: financial attribution. Confirms the six-unit position is carried in the seller's ledger and has not been cleared downstream.",
  },
  {
    kind: "case",
    title: "Amazon case history · AmazonCase-19822888381.html",
    subtitle: "Role: action and response record · Seller Central · case 19822888381 · governed event history",
    file: "AmazonCase-19822888381.html",
    confidence: "0.89",
    detail: "Seller Central case history preserving submission, Amazon requests, responses, timestamps, and the decision state attached to the governed event record.",
    source: "Source record: Amazon Seller Central case history · captured 04 Sep 2026 · response linked to governed event",
    connection: "Role: action record. Preserves the filing trail and prevents the case response from being separated from the underlying evidence.",
  },
];

const evidenceLog = [
  { time: "09:17:58", label: "Source population accepted", detail: "Twelve source classes are required for this control. Ten artifacts are available; two non-material source classes remain outstanding and are recorded rather than assumed complete within source run NTH-US-Q1-2026-0904.", file: "SourcePopulationRegister-Q1-2026.csv" },
  { time: "09:18:12", label: "API and structured records normalized", detail: "Amazon SP-API shipment, inventory, settlement, and reimbursement populations were parsed, period-scoped, deduplicated, and linked to legal entity NTH-US-01 and merchant account NTH-US-01.", file: "AmazonSPAPI-SourceRun-NTH-US-Q1-2026-0904.json" },
  { time: "09:18:42", label: "Observed outcome recorded", detail: "Amazon receiving records show 42 units received against 48 expected at ONT8. Six-unit variance remains unresolved.", file: "RECEIVE-ONT8-1847.csv" },
  { time: "09:19:06", label: "Clearing test completed", detail: "No reimbursement credit or reversal matched to the six-unit inbound shortage in settlement SETTLE-2026-01-AC7 through the review cutoff.", file: "SETTLE-2026-Q1.csv" },
  { time: "09:19:31", label: "Valuation basis confirmed", detail: "Seller ledger and supplier invoice support a $64.75 unit-cost basis. Supported exposure: 6 × $64.75 = $388.50.", file: "ERP-Inventory-Variance-Q1.xlsx" },
  { time: "09:19:48", label: "Relationship match completed", detail: "Shipment, carrier, procurement, receiving, inventory, settlement, reimbursement, and ERP records resolve to EVT-FBA-2026-0001847. Eight source classes match without material conflict.", file: "EvidenceIndex-EVT-FBA-2026-0001847.csv" },
  { time: "09:20:14", label: "Control sufficiency assessed", detail: "Evidence supports Finance review and controlled action. Financial conclusion: permitted for approval, not automatic certainty. Outstanding source classes remain visible in the exception register and excluded from the approved position.", file: "ControlSufficiency-EVT-FBA-2026-0001847.pdf" },
];

const documentSourceIcons = [
  { src: "/amazon-logo-transparent-circle.png", alt: "Amazon" },
  { src: "/outlookicon.webp", alt: "Outlook" },
  { src: "/onedriive.png", alt: "OneDrive" },
  { src: "/gmailicon.png", alt: "Gmail" },
  { src: "/quickbooks.png", alt: "QuickBooks" },
  { src: "/Driveboy.png", alt: "Google Drive" },
  { src: "/Dropbox_Icon.svg.png", alt: "Dropbox" },
  { src: "/xero.png", alt: "Xero" },
  { src: "/integration-icons/netsuite.png", alt: "NetSuite" },
  { src: "/integration-icons/sap-s4hana.png", alt: "SAP" },
  { src: "/gmailicon.png", alt: "Gmail" },
  { src: "/amazon-logo-transparent-circle.png", alt: "Amazon" },
] as const;

export function EvidenceReviewOnly({ showComplete, onComplete }: { showComplete: boolean; onComplete: () => void }) {
  const getDocumentIcon = (index: number) => documentSourceIcons[index % documentSourceIcons.length];

  return <div className="preview-google-sans w-full bg-white text-[#182026]">
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} aria-label="Governed evidence population" className="border border-[#DCE8EE] bg-white px-5 pb-5 pt-5 sm:px-7">
      <div className="mb-4 flex items-center gap-2"><div><h2 className="text-[13px] font-semibold tracking-tight text-[#66737F]">Governed evidence population</h2><p className="mt-1 text-[11px] font-medium text-[#9AA7B0]">12 required · 10 available to examine · 2 outstanding</p></div><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
      <div className="relative">
        {matchedDocuments.map((item, index) => <motion.article key={item.file} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + index * 0.09, duration: 0.42, ease: [0.22, 1, 0.36, 1] }} className="relative pl-5 sm:pl-6">
          {index < matchedDocuments.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
          <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
          <p className="pb-2 pt-2 text-[10px] leading-4 tracking-tight text-[#66737F]">{item.connection}</p>
          <div className="flex items-start gap-3 border-b border-[#EEF2F4] px-3 py-3 sm:px-4">
            <img src={getDocumentIcon(index).src} alt={getDocumentIcon(index).alt} className="mt-0.5 h-6 w-6 shrink-0 object-contain" />
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><p className="min-w-0 text-[11px] font-semibold tracking-tight text-[#36404A]">{item.file}</p><span className="text-[11px] font-semibold tracking-tight text-[#4D5B66]">{item.confidence}</span></div><p className="mt-0.5 text-[10px] leading-4 tracking-tight text-[#66737F]">{item.title}</p><p className="mt-1 text-[10px] leading-4 tracking-tight text-[#7B8991]">{item.detail}</p></div>
          </div>
        </motion.article>)}
      </div>
    </motion.section>
    <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} aria-label="Evidence sufficiency log" className="mt-4 border border-[#DCE8EE] bg-white px-5 pb-6 pt-5 sm:px-7">
      <div className="mb-4 flex items-center gap-2"><h2 className="text-[13px] font-semibold tracking-tight text-[#66737F]">Evidence sufficiency log</h2><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
      <div className="space-y-2">
        {evidenceLog.map((entry, index) => <motion.div key={entry.file} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9 + index * 0.1, duration: 0.38 }} className="relative grid grid-cols-[64px_24px_minmax(0,1fr)] gap-3 border-b border-[#EEF2F4] px-2 py-3 sm:grid-cols-[76px_26px_minmax(0,1fr)] sm:gap-4 sm:px-3"><time className="pt-1 font-mono text-[10px] tracking-tight text-[#7B8991]">{entry.time}</time><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4F8067]" aria-label="Recorded check"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span><div className="min-w-0"><p className="text-[11px] font-semibold tracking-tight text-[#36404A]">{entry.label}</p><p className="mt-1 text-[11px] leading-4 tracking-tight text-[#66737F]">{entry.detail}</p><p className="mt-1 truncate text-[10px] tracking-tight text-[#9AA7B0]">{entry.file}</p></div></motion.div>)}
      </div>
      {showComplete ? <button type="button" onClick={onComplete} className="mx-auto mt-5 block rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black">Complete evidence review</button> : null}
    </motion.section>
  </div>;
}

type EvidenceRequiredProps = {
  showSearch?: boolean;
  showSidebar?: boolean;
  flat?: boolean;
  embedded?: boolean;
  withDemoShell?: boolean;
  boundaryContext?: boolean;
};

function EvidenceRequiredContent({ showSearch = true, showSidebar = true, flat = false, embedded = false, boundaryContext = false }: EvidenceRequiredProps) {
  const [toast, setToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const [revealStep, setRevealStep] = useState(0);
  const totalRevealSteps = matchedDocuments.length + evidenceLog.length;
  useEffect(() => {
    if (reduceMotion) {
      setRevealStep(totalRevealSteps);
      return;
    }
    setRevealStep(0);
    let delay = 450;
    const timers = Array.from({ length: totalRevealSteps }, (_, index) => {
      const timer = window.setTimeout(() => setRevealStep(index + 1), delay);
      delay += index < matchedDocuments.length - 1 ? 540 : 480;
      return timer;
    });
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduceMotion, totalRevealSteps]);
  const showDocument = (item: EvidenceItem) => {
    setToast(`${item.file} opened for review`);
    window.setTimeout(() => setToast(null), 2600);
  };
  const getDocumentIcon = (index: number) => documentSourceIcons[index % documentSourceIcons.length];
  const visibleDocumentCount = Math.min(matchedDocuments.length, revealStep);
  const visibleLogCount = Math.max(0, Math.min(evidenceLog.length, revealStep - matchedDocuments.length));
  return <main className={`preview-google-sans ${embedded ? "min-h-0" : "min-h-screen"} overflow-x-auto text-[#182026] ${flat ? "bg-white" : "bg-[#FAFAF7]"}`}>
    {toast ? <div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-[8px] bg-[#26333A] px-4 py-3 text-[12px] font-semibold tracking-tight text-white shadow-[0_14px_32px_rgba(24,32,38,0.22)]">{toast}</div> : null}
    <div className="mx-auto flex min-w-[820px] max-w-[1320px] items-start gap-3 px-4 py-2 sm:min-w-0 sm:px-6 sm:py-4">
      {showSidebar ? <aside aria-label="Evidence preview controls" className="sticky top-4 flex w-[52px] shrink-0 flex-col items-center gap-2 rounded-[5px] border border-[#DDE3E6] bg-[#EEF1F2] p-1.5">
        <button type="button" title="Evidence record" aria-label="Evidence record" onClick={() => setToast("Evidence record selected")} className="flex h-9 w-9 items-center justify-center rounded-[5px] bg-[#D9E0E3] text-[#26333A] hover:bg-[#D1DADD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74DE]/35">
          <ListChecks className="h-4 w-4" strokeWidth={1.8} />
        </button>
        <button type="button" title="Evidence files" aria-label="Evidence files" onClick={() => setToast("Evidence files selected")} className="flex h-9 w-9 items-center justify-center rounded-[5px] text-[#52616A] hover:bg-[#D9E0E3] hover:text-[#26333A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74DE]/35">
          <Files className="h-4 w-4" strokeWidth={1.8} />
        </button>
        <button type="button" title="Control layers" aria-label="Control layers" onClick={() => setToast("Control layers selected")} className="mt-12 flex h-9 w-9 items-center justify-center rounded-[5px] text-[#52616A] hover:bg-[#D9E0E3] hover:text-[#26333A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74DE]/35">
          <Layers3 className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </aside> : null}
      <div className="min-w-0 flex-1">
        {embedded ? null : showSearch ? <nav aria-label="Evidence preview search" className="mb-3 rounded-[10px] border border-[#DCE3E7] bg-white p-1.5 shadow-[0_1px_2px_rgba(24,32,38,0.03)]">
          <label className="flex h-9 items-center gap-2 rounded-[10px] bg-[#FBFCFC] px-3 focus-within:ring-2 focus-within:ring-[#0B74DE]/10">
            <img src="/logoimagetwo.png" alt="Margin" className="h-3.5 w-auto shrink-0 object-contain" />
            <Search className="h-3.5 w-3.5 shrink-0 text-[#8A99A3]" strokeWidth={1.8} aria-hidden="true" />
            <input aria-label="Margin Search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Margin Search" className="min-w-0 flex-1 bg-transparent text-[12px] tracking-tight text-[#182026] outline-none placeholder:text-[#8A99A3]" />
          </label>
        </nav> : <div aria-hidden="true" className="mb-3 h-[51px]" />}
        <section className={flat ? "overflow-hidden bg-white" : "overflow-hidden rounded-[5px] border border-[#DCE8EE] bg-white shadow-[0_2px_8px_rgba(24,32,38,0.03)]"}>
        <div>
        <section className="px-5 pb-5 pt-3 sm:px-6 sm:pt-4">
          {boundaryContext ? <div className="mb-5 rounded-[8px] border border-[#DCE5EA] bg-[#F7FAFC] px-4 py-4"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607887]">The boundary is now populated by the records Margin can examine.</p><p className="mt-2 max-w-[760px] text-[12px] leading-5 text-[#52616A]">These records are not interchangeable documents. Each has a defined role in testing the reported recovery across the account, marketplace, entity, provider case, and Q1 2026 period.</p><div className="mt-3 flex flex-wrap gap-2 text-[10px] font-semibold tracking-tight text-[#52616A]"><span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#DCE5EA]">Avenrow Commerce Group</span><span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#DCE5EA]">Amazon US</span><span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#DCE5EA]">Q1 2026</span><span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#DCE5EA]">Provider case 1842</span><span className="rounded-full bg-[#EEF5FA] px-2.5 py-1 text-[#315F89] ring-1 ring-[#C9D9E2]">Read-only examination</span></div></div> : null}
          <div className="mb-4 flex items-center gap-2"><div><h2 className="text-[12px] font-semibold tracking-tight text-[#66737F]">Governed evidence population</h2><p className="mt-1 text-[11px] font-medium text-[#9AA7B0]">12 required · 10 available to examine · 2 outstanding</p></div><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
          <div className="relative">
            {matchedDocuments.map((item, index) => index < visibleDocumentCount ? <motion.article key={item.file} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.34 }} className="relative pl-5 sm:pl-6">
              {index < matchedDocuments.length - 1 ? <div className="absolute bottom-0 left-[1px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
              <span className="absolute left-0 top-[22px] z-10 h-[2px] w-[2px] rounded-full bg-[#0B74DE] ring-2 ring-white" aria-hidden="true" />
              {index === matchedDocuments.length - 1 ? <span className="absolute bottom-0 left-[-3px] h-1 w-2 bg-white" aria-hidden="true" /> : null}
              <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{item.connection}</p>
              <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <img src={getDocumentIcon(index).src} alt={getDocumentIcon(index).alt} className="h-6 w-6 shrink-0 object-contain" />
                  <div className="min-w-0 flex-1"><div className="flex min-w-0 items-center gap-3"><p className="min-w-0 truncate text-[11px] font-semibold tracking-tight text-[#36404A]">{item.file}</p><span className="shrink-0 text-[11px] font-semibold tracking-tight text-[#4D5B66]">{item.confidence}</span><button type="button" onClick={() => showDocument(item)} className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium tracking-tight text-[#36404A] hover:text-[#0B74DE]">Open<ArrowRight className="h-3.5 w-3.5" /></button></div><p className="mt-0.5 truncate text-[10px] tracking-tight text-[#66737F]">{item.title}</p></div>
                </div>
              </div>
            </motion.article> : null)}
          </div>
          {boundaryContext ? <div className="mt-5 rounded-[8px] border border-[#E8D8D8] bg-[#FCF8F8] px-4 py-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C5F5F]">Evidence chain status</p><p className="mt-2 text-[12px] font-medium leading-5 tracking-tight text-[#4D4F50]">The available records map the expected inbound, observed delivery, valuation, receiving, clearing, and ledger path.</p><p className="mt-2 border-t border-[#EEDDDD] pt-2 text-[11px] leading-4 text-[#8C5F5F]">Two source classes remain outstanding. The reported recovery cannot yet be treated as a closed financial position.</p></div> : null}
        </section>
        <section className="border-t border-[#E7EEF2] px-5 pb-6 pt-5 sm:px-6">
          <div className="mb-4 flex items-center gap-2"><h2 className="text-[12px] font-semibold tracking-tight text-[#66737F]">Evidence sufficiency log</h2><div className="h-px flex-1 bg-[#DCE8EE]" /></div>
          <div className="space-y-3">
            {evidenceLog.map((entry, index) => index < visibleLogCount ? <motion.div key={entry.file} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.34 }} className="relative grid grid-cols-[58px_24px_minmax(0,1fr)] gap-3 px-3 py-3 sm:grid-cols-[70px_26px_minmax(0,1fr)] sm:gap-4 sm:px-4">
              {index < visibleLogCount - 1 ? <span className="absolute bottom-[-14px] left-[96px] h-3 w-px bg-[#C9D6DE] sm:left-[115px]" aria-hidden="true" /> : null}
              <time className="pt-1 font-mono text-[10px] tracking-tight text-[#7B8991]">{entry.time}</time>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4F8067]" aria-label="Recorded check"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>
              <div className="min-w-0"><p className="text-[11px] font-semibold tracking-tight text-[#36404A]">{entry.label}</p><p className="mt-1 text-[11px] leading-4 tracking-tight text-[#66737F]">{entry.detail}</p><p className="mt-1 truncate text-[10px] tracking-tight text-[#9AA7B0]">{entry.file}</p></div>
            </motion.div> : null)}
          </div>
          {boundaryContext ? <div className="mt-6 border-t border-[#E7EEF2] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A99A3]">Current examination state</p><p className="mt-2 text-[12px] font-medium leading-5 tracking-tight text-[#36404A]">The evidence reviewed supports continued examination, but not closure of the reported recovery.</p><p className="mt-1 text-[11px] leading-4 tracking-tight text-[#66737F]">Conclusion: the complete reimbursement position remains unresolved from the evidence reviewed.</p></div> : null}
        </section>
        </div>
      </section>
      </div>
    </div>
  </main>;
}

export default function EvidenceRequired({ showSearch = true, showSidebar = true, flat = false, embedded = false, withDemoShell = false, boundaryContext = false }: EvidenceRequiredProps) {
  const content = withDemoShell
    ? <EvidenceRequiredContent showSearch={false} showSidebar={false} flat embedded boundaryContext={boundaryContext} />
    : <EvidenceRequiredContent showSearch={showSearch} showSidebar={showSidebar} flat={flat} embedded={embedded} boundaryContext={boundaryContext} />;
  if (!withDemoShell) return content;
  return (
    <div className="min-h-0 overflow-hidden bg-transparent p-0 sm:min-h-screen sm:bg-[#EAF1F5] sm:p-4 md:p-6">
      <div className="mx-auto max-w-[1280px] rounded-none bg-transparent p-0 shadow-none sm:rounded-[14px] sm:bg-[#DDE8ED]/65 sm:p-4 sm:shadow-[0_24px_70px_rgba(72,103,122,0.13)] md:p-6">
        <div className="relative h-auto min-h-0 overflow-y-auto overscroll-contain rounded-[10px] border border-[#C9D9E1] bg-[#FBFAF7] shadow-[0_10px_30px_rgba(37,49,58,0.09)] sm:h-[min(600px,62vw)] sm:min-h-[320px]">
          <ScaledDemoStage designWidth={900} designHeight={620}>
            <DemoTestsShell embedded>
              <div className="overflow-hidden rounded-[10px] border border-[#C9D9E1] bg-[#FBFAF7]">{content}</div>
            </DemoTestsShell>
          </ScaledDemoStage>
        </div>
      </div>
    </div>
  );
}
