import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

export function RoutinePlanAddOn() {
  return <main className="min-h-screen bg-white px-5 py-10 font-google-sans text-[#182026] sm:px-10 sm:py-16"><div className="mx-auto max-w-[980px]"><p className="text-[10px] font-medium uppercase tracking-tight text-[#8B857F]">Generated control plan</p><h1 className="mt-2 text-[24px] font-medium tracking-tight sm:text-[32px]">Settlement Variance Control</h1><p className="mt-2 max-w-[620px] text-[12px] leading-5 text-[#77716B]">The proposed routine defines when Margin runs, what it reads, what it does, and what it produces.</p><div className="mt-10 grid gap-3 sm:grid-cols-2">{[["Schedule", "Every Monday at 09:00 UTC"], ["Sources", "Gmail · Amazon · Outlook · OneDrive · QuickBooks"], ["Instructions", "Reconcile settlement variance and deliver findings with sources attached"], ["Deliver", "Deliver findings with the supporting source records attached"]].map(([title, body]) => <article key={title} className="rounded-[10px] bg-[#F1F2F2] p-5"><p className="text-[10px] font-semibold uppercase tracking-tight text-[#8B857F]">{title}</p><p className="mt-3 text-[13px] leading-5 text-[#36404A]">{body}</p></article>)}</div></div></main>;
}

export function SlackHandoffAddOn({ onComplete }: { onComplete: () => void }) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "moving" | "selected">(reduceMotion ? "selected" : "idle");
  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(onComplete, 1200);
      return () => window.clearTimeout(timer);
    }
    const moveTimer = window.setTimeout(() => setPhase("moving"), 600);
    const selectTimer = window.setTimeout(() => setPhase("selected"), 1900);
    const completeTimer = window.setTimeout(onComplete, 3100);
    return () => {
      window.clearTimeout(moveTimer);
      window.clearTimeout(selectTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, reduceMotion]);

  const platforms = [
    { name: "Gmail", src: "/gmailicon.png", tone: "bg-[#FFF6F4]" },
    { name: "Amazon", src: "/amazon-logo-transparent-circle.png", tone: "bg-[#FFF9EE]" },
    { name: "Slack", src: "/slack-icon-2019.png", tone: "bg-[#F3F0FF]" },
    { name: "QuickBooks", src: "/quickbooks.png", tone: "bg-[#F0FAF4]" },
  ];

  return <main className="flex min-h-screen items-center justify-center bg-white px-5 py-12 font-google-sans sm:px-10"><div className="relative flex w-full max-w-[460px] items-center justify-center gap-4 sm:max-w-[560px] sm:gap-8" aria-label="Connected systems">{platforms.map((platform) => <motion.span key={platform.name} animate={phase === "selected" && platform.name === "Slack" ? { y: -7, scale: 1.14, boxShadow: "0 14px 28px rgba(97,31,105,0.2)" } : { y: 0, scale: 1, boxShadow: "0 5px 14px rgba(24,32,38,0.06)" }} transition={{ duration: reduceMotion ? 0 : 0.38 }} className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[16px] p-3 sm:h-[86px] sm:w-[86px] sm:rounded-[19px] sm:p-4 ${platform.tone}`}><img src={platform.src} alt="" className="h-full w-full object-contain" /></motion.span>)}<motion.span aria-hidden="true" animate={phase === "idle" ? { left: "8%", top: "125%" } : phase === "moving" ? { left: "72%", top: "108%" } : { left: "72%", top: "45%" }} transition={{ duration: reduceMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)]"><MousePointer2 className="h-8 w-8 fill-white stroke-[1.8] sm:h-10 sm:w-10" /></motion.span></div></main>;
}
