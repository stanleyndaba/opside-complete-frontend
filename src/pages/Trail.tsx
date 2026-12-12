import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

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

export default function Trail() {
  const reducedMotion = useReducedMotion() ?? false;
  const [visibleCount, setVisibleCount] = useState(reducedMotion ? nodes.length : 0);
  const allVisible = visibleCount >= nodes.length;

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(nodes.length);
      return;
    }

    setVisibleCount(0);
    const timers = nodes.map((_, index) => window.setTimeout(() => setVisibleCount(index + 1), 420 + index * 260));
    return () => timers.forEach(window.clearTimeout);
  }, [reducedMotion]);

  return (
    <section aria-label="Evidence trail map" className="relative mt-7 h-[min(620px,65vh)] min-h-[500px] w-full overflow-hidden rounded-[10px] border border-[#E0E7EA] bg-white font-google-sans text-[#182026] shadow-[0_12px_36px_rgba(37,49,58,0.06)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #DDE5E8 1px, transparent 0)", backgroundSize: "34px 34px" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(36,91,255,0.05),transparent_30%)]" />
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {edges.map(([from, to], index) => (
            <motion.line
              key={`${from}-${to}`}
              x1={nodes.find((node) => node.id === from)?.x}
              y1={nodes.find((node) => node.id === from)?.y}
              x2={nodes.find((node) => node.id === to)?.x}
              y2={nodes.find((node) => node.id === to)?.y}
              vectorEffect="non-scaling-stroke"
              stroke="#8CA7BA"
              strokeWidth="0.24"
              strokeDasharray="0.32 1.15"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={allVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ delay: reducedMotion ? 0 : index * 0.18, duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
            />
          ))}
        </svg>
        <div className="absolute inset-0">
          {nodes.map((node, index) => {
            const visible = index < visibleCount;
            const active = allVisible || (node.id === "event" && visibleCount >= 1);

            return (
              <motion.div
                key={node.id}
                className="absolute"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                initial={false}
                animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.65 }}
                transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={`absolute left-1/2 top-1/2 block h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(61,83,95,0.18)] transition-colors duration-500 sm:h-4 sm:w-4 ${active ? "bg-[#0B74DE]" : "bg-[#AAB7BE]"}`} />
                <div className={`absolute left-1/2 top-5 w-[150px] -translate-x-1/2 text-center sm:w-[190px] ${index % 2 === 0 ? "sm:top-6" : "sm:-top-9"}`}>
                  <p className="text-[10px] font-semibold tracking-tight text-[#303B41] sm:text-[11px]">{node.label}</p>
                  <p className="mt-0.5 text-[9px] leading-4 text-[#8A99A3] sm:text-[10px]">{node.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-3 rounded-[7px] border border-[#E0E7EA] bg-white/90 px-3 py-2 text-[10px] text-[#66737F] backdrop-blur-sm">
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#AAB7BE]" />Located</span>
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#0B74DE]" />Connected</span>
          <span className="flex items-center gap-1.5"><i className="h-px w-4 border-t border-dashed border-[#8CA7BA]" />Related trail</span>
        </div>
    </section>
  );
}
