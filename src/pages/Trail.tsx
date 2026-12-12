import { ArrowRight, Search, Store } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const nodes = [
  { id: "event", label: "Event anchor", detail: "EVT-FBA-2026-0001847", x: 50, y: 47 },
  { id: "shipment", label: "Shipment record", detail: "FBA18QZ7M4K2", x: 26, y: 25 },
  { id: "receiving", label: "Receiving delta", detail: "48 expected · 42 received", x: 27, y: 70 },
  { id: "case", label: "Amazon case", detail: "Case 19822888381", x: 73, y: 24 },
  { id: "settlement", label: "Settlement line", detail: "SETTLE-2026-Q1", x: 75, y: 69 },
  { id: "payout", label: "Payout trail", detail: "Cash realization path", x: 91, y: 45 },
  { id: "inventory", label: "Inventory movement", detail: "Q1 movement ledger", x: 10, y: 46 },
  { id: "reversal", label: "Reversal check", detail: "Post-event window", x: 61, y: 86 },
  { id: "ledger", label: "Ledger treatment", detail: "ERP variance account", x: 39, y: 89 },
] as const;

const edges = [
  ["event", "shipment"],
  ["event", "receiving"],
  ["event", "case"],
  ["event", "settlement"],
  ["event", "inventory"],
  ["settlement", "payout"],
  ["settlement", "reversal"],
  ["receiving", "ledger"],
] as const;

function TrailNavbar() {
  return <header className="flex h-[68px] items-center justify-between border-b border-[#E3E7E9] bg-white px-5 sm:px-8"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#18191A] text-[12px] font-semibold text-white">M</div><span className="brand-wordmark text-[17px] text-[#18191A]">Margin</span></div><div className="flex items-center gap-4 sm:gap-6"><div className="hidden h-9 w-[clamp(180px,26vw,330px)] items-center gap-2 rounded-[8px] border border-[#DEDEDE] bg-[#FAFAFA] px-3 sm:flex"><Search className="h-4 w-4 text-[#858787]" strokeWidth={1.65} /><span className="h-3 w-px bg-[#E6E6E6]" /></div><Store className="h-[18px] w-[18px] text-[#5E6061]" strokeWidth={1.7} /></div></header>;
}

export default function Trail({ onContinue }: { onContinue?: () => void }) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion() ?? false;
  const [visibleCount, setVisibleCount] = useState(reducedMotion ? nodes.length : 0);
  const allVisible = visibleCount >= nodes.length;
  const continueToEvidence = onContinue ?? (() => navigate("/demo-scene-three"));

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(nodes.length);
      return;
    }
    setVisibleCount(0);
    const timers = nodes.map((_, index) => window.setTimeout(() => setVisibleCount(index + 1), 420 + index * 260));
    return () => timers.forEach(window.clearTimeout);
  }, [reducedMotion]);

  const point = (id: string) => {
    const node = nodes.find((item) => item.id === id);
    return node ? `${node.x}% ${node.y}%` : "50% 50%";
  };

  return <main className="min-h-screen overflow-hidden bg-[#FBFCFC] font-google-sans text-[#182026]"><TrailNavbar /><div className="mx-auto flex min-h-[calc(100vh-68px)] w-full max-w-[1480px] flex-col px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10"><div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#E3E7E9] pb-5"><div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7D8A91]">Evidence / Trail</p><h1 className="mt-2 text-[25px] font-semibold tracking-[-0.035em] text-[#18191A] sm:text-[35px]">Reconstructing the evidence trail</h1><p className="mt-2 max-w-[680px] text-[12px] leading-5 text-[#66737F] sm:text-[13px]">Margin is locating the event anchor first, then connecting the operational, Amazon, settlement, payout, and ledger records that explain what happened.</p></div><div className="rounded-[8px] border border-[#DCE5EA] bg-white px-3 py-2.5 text-right"><p className="text-[10px] text-[#8A99A3]">Trail state</p><p className="mt-0.5 text-[12px] font-semibold text-[#315F89]">{allVisible ? "Ready to connect" : `Locating ${visibleCount} of ${nodes.length}`}</p></div></div><section aria-label="Evidence trail map" className="relative mt-5 min-h-[500px] flex-1 overflow-hidden rounded-[10px] border border-[#E0E7EA] bg-white shadow-[0_12px_36px_rgba(37,49,58,0.06)] sm:min-h-[570px]"><div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #DDE5E8 1px, transparent 0)", backgroundSize: "34px 34px" }} /><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(36,91,255,0.05),transparent_30%)]" /><svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{edges.map(([from, to], index) => <motion.line key={`${from}-${to}`} x1={nodes.find((node) => node.id === from)?.x} y1={nodes.find((node) => node.id === from)?.y} x2={nodes.find((node) => node.id === to)?.x} y2={nodes.find((node) => node.id === to)?.y} vectorEffect="non-scaling-stroke" stroke="#8CA7BA" strokeWidth="0.16" strokeDasharray="1.2 1.2" initial={{ pathLength: 0, opacity: 0 }} animate={allVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} transition={{ delay: reducedMotion ? 0 : index * 0.18, duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }} />)}</svg><div className="absolute inset-0">{nodes.map((node, index) => { const visible = index < visibleCount; const active = allVisible || node.id === "event" && visibleCount >= 1; return <motion.div key={node.id} className="absolute" style={{ left: `${node.x}%`, top: `${node.y}%` }} initial={false} animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.65 }} transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}><span className={`absolute left-1/2 top-1/2 block h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(61,83,95,0.18)] transition-colors duration-500 sm:h-4 sm:w-4 ${active ? "bg-[#0B74DE] shadow-[0_0_0_5px_rgba(11,116,222,0.12)]" : "bg-[#AAB7BE]"}`} /><div className={`absolute left-1/2 top-5 w-[150px] -translate-x-1/2 text-center sm:w-[190px] ${index % 2 === 0 ? "sm:top-6" : "sm:-top-9"}`}><p className="text-[10px] font-semibold tracking-tight text-[#303B41] sm:text-[11px]">{node.label}</p><p className="mt-0.5 text-[9px] leading-4 text-[#8A99A3] sm:text-[10px]">{node.detail}</p></div></motion.div>; })}</div><div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-3 rounded-[7px] border border-[#E0E7EA] bg-white/90 px-3 py-2 text-[10px] text-[#66737F] backdrop-blur-sm"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#AAB7BE]" />Located</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#0B74DE]" />Connected</span><span className="flex items-center gap-1.5"><i className="h-px w-4 border-t border-dashed border-[#8CA7BA]" />Related trail</span></div></section><div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-[11px] leading-5 text-[#66737F]">{allVisible ? "The event trail is assembled. Continue to inspect the connected evidence chain." : "Locating source records across the event boundary…"}</p><button type="button" onClick={continueToEvidence} disabled={!allVisible} className={`inline-flex items-center gap-2 rounded-[7px] px-4 py-2.5 text-[12px] font-semibold transition ${allVisible ? "bg-[#18191A] text-white hover:bg-black" : "cursor-not-allowed bg-[#E8EDF0] text-[#9AA7B0]"}`}>Continue to Evidence chain reconstruction <ArrowRight className="h-3.5 w-3.5" /></button></div></div></main>;
}
