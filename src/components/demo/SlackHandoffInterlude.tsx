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
    { name: "ChatGPT", mark: "✳", markClass: "text-[#10A37F]" },
    { name: "Claude (Anthropic)", mark: "✦", markClass: "text-[#C46A3A]" },
  ];

  return (
    <main className="flex min-h-[520px] items-center justify-center bg-white px-5 py-12 font-google-sans sm:px-10">
      <div className="relative rounded-[22px] bg-[#F1F2F3] p-5 shadow-[0_14px_32px_rgba(24,32,38,0.1)] sm:p-6" aria-label="Select Slack handoff">
        <div className="relative flex w-full max-w-[600px] flex-nowrap items-center justify-center gap-3 sm:gap-5">
          {platforms.map((platform) => <motion.span key={platform.name} initial={false} animate={phase === "selected" && platform.name === "Slack" ? { y: -5, scale: 1.1 } : { y: 0, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.38 }} className="flex h-12 w-12 shrink-0 items-center justify-center p-2 sm:h-14 sm:w-14 sm:p-2.5">{"src" in platform ? <img src={platform.src} alt={`${platform.name} app`} loading="eager" decoding="sync" fetchPriority="high" width="56" height="56" className="h-full w-full object-contain" /> : <span aria-label={`${platform.name} app`} className={`font-google-sans text-[25px] font-semibold leading-none ${platform.markClass}`}>{platform.mark}</span>}</motion.span>)}
        </div>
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
      <AnimatePresence mode="wait" initial={false}>
        {selected ? <motion.div key="slack" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}><SlackInterface embedded context={context} /></motion.div> : <motion.div key="selection" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 18 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}><SlackAppSelection playing={playing} onComplete={() => setSelected(true)} /></motion.div>}
      </AnimatePresence>
    </div>
  );
}
