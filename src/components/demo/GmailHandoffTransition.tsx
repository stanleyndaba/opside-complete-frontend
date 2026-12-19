import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { DEMO_AUTO_PLAYBACK_ENABLED } from "@/components/demo/DemoFlowContext";
import { GmailInterface } from "@/components/demo/GmailHandoffInterlude";

export function GmailHandoffTransition({ onComplete, playing }: { onComplete: () => void; playing: boolean }) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const clickStarted = useRef(false);
  const [elapsed, setElapsed] = useState(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (playing || !DEMO_AUTO_PLAYBACK_ENABLED) setElapsed((value) => value + 100);
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (elapsed >= (reduceMotion ? 900 : 2350)) onComplete();
  }, [elapsed, onComplete, reduceMotion]);

  useEffect(() => {
    if (clickStarted.current || elapsed < (reduceMotion ? 500 : 1650)) return;
    clickStarted.current = true;
    rootRef.current?.querySelector<HTMLButtonElement>('[data-demo-target="gmail-open-amazon-case"]')?.click();
    setOpened(true);
  }, [elapsed, reduceMotion]);

  const cursorPhase = reduceMotion || elapsed >= 1250 ? "selected" : elapsed >= 350 ? "moving" : "idle";

  return (
    <main ref={rootRef} className="relative flex h-full min-h-[520px] w-full items-center justify-center bg-transparent font-google-sans" aria-label="Gmail inbox and opened message">
      <GmailInterface opened={opened} onOpen={() => setOpened(true)} />
      {!opened ? <motion.span aria-hidden="true" animate={cursorPhase === "idle" ? { left: "17%", top: "104%" } : cursorPhase === "moving" ? { left: "54%", top: "34%" } : { left: "54%", top: "30%" }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)]"><MousePointer2 className="h-8 w-8 fill-white stroke-[1.8] sm:h-10 sm:w-10" /></motion.span> : null}
    </main>
  );
}
