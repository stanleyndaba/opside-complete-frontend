import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { SlackInterface, type SlackDemoContext } from "@/pages/SlackInterface";

function SlackAppSelection({ onComplete, playing }: { onComplete: () => void; playing: boolean }) {
  const reduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => { if (playing) setElapsed((value) => value + 100); }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (elapsed >= (reduceMotion ? 900 : 2350)) onComplete();
  }, [elapsed, onComplete, reduceMotion]);

  const phase = reduceMotion || elapsed >= 1500 ? "selected" : elapsed >= 450 ? "moving" : "idle";

  const platforms = [
    { name: "Gmail", src: "/gmailicon.png", tone: "bg-[#FFF6F4]" },
    { name: "Amazon", src: "/amazon-logo-transparent-circle.png", tone: "bg-[#FFF9EE]" },
    { name: "Slack", src: "/slack-icon-2019.png", tone: "bg-[#F3F0FF]" },
    { name: "QuickBooks", src: "/quickbooks.png", tone: "bg-[#F0FAF4]" },
  ];

  return (
    <main className="flex min-h-[520px] items-center justify-center bg-white px-5 py-12 font-google-sans sm:px-10">
      <div className="relative flex w-full max-w-[560px] items-center justify-center gap-4 sm:gap-8" aria-label="Select Slack handoff">
        {platforms.map((platform) => <motion.span key={platform.name} animate={phase === "selected" && platform.name === "Slack" ? { y: -7, scale: 1.14, boxShadow: "0 14px 28px rgba(97,31,105,0.2)" } : { y: 0, scale: 1, boxShadow: "0 5px 14px rgba(24,32,38,0.06)" }} transition={{ duration: reduceMotion ? 0 : 0.38 }} className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[16px] p-3 sm:h-[86px] sm:w-[86px] sm:rounded-[19px] sm:p-4 ${platform.tone}`}><img src={platform.src} alt={`${platform.name} app`} className="h-full w-full object-contain" /></motion.span>)}
        <motion.span aria-hidden="true" animate={phase === "idle" ? { left: "8%", top: "125%" } : phase === "moving" ? { left: "72%", top: "108%" } : { left: "72%", top: "45%" }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)]"><MousePointer2 className="h-8 w-8 fill-white stroke-[1.8] sm:h-10 sm:w-10" /></motion.span>
      </div>
    </main>
  );
}

export function SlackHandoffInterlude({ context, onComplete, playing, label, detail, slackDuration = 12000 }: { context: SlackDemoContext; onComplete: () => void; playing: boolean; label: string; detail: string; slackDuration?: number }) {
  const [selected, setSelected] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!selected) return undefined;
    const timer = window.setInterval(() => { if (playing) setElapsed((value) => value + 100); }, 100);
    return () => window.clearInterval(timer);
  }, [playing, selected]);
  useEffect(() => { if (selected && elapsed >= slackDuration) onComplete(); }, [elapsed, onComplete, selected, slackDuration]);

  return (
    <div className="relative">
      <div className="mb-3 flex items-start gap-3 rounded-[9px] border border-[#D8C9E2] bg-[#FBF7FC] px-4 py-3 text-[#4A2856] shadow-[0_4px_14px_rgba(74,40,86,0.08)]" role="status">
        <img src="/slack-icon-2019.png" alt="Slack" className="mt-0.5 h-5 w-5 shrink-0 object-contain" />
        <div className="min-w-0"><p className="text-[12px] font-semibold tracking-tight">{label}</p><p className="mt-0.5 text-[11px] leading-5 text-[#765D80]">{detail}</p></div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {selected ? <motion.div key="slack" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}><SlackInterface embedded context={context} /></motion.div> : <motion.div key="selection" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 18 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}><SlackAppSelection playing={playing} onComplete={() => setSelected(true)} /></motion.div>}
      </AnimatePresence>
    </div>
  );
}
