import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DEMO_AUTO_PLAYBACK_ENABLED } from "@/components/demo/DemoFlowContext";
import { GmailInterface } from "@/components/demo/GmailHandoffInterlude";
import { YouCursor as MousePointer2 } from "@/components/demo/YouCursor";

const OPENED_AT = 2500;
const FOCUS_AT = 650;
const PRESS_AT = 2050;
const HEADING_HOLD_MS = 1800;
const SCROLL_END_MS = 3150;
const SEQUENCE_END = OPENED_AT + 4300;

export function GmailHandoffTransition({ onComplete, playing }: { onComplete: () => void; playing: boolean }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [elapsed, setElapsed] = useState(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      // Scene 2 is an inspection sequence, so it must run when manually entered
      // as well as during presentation playback.
      if (playing || !DEMO_AUTO_PLAYBACK_ENABLED) setElapsed((value) => value + 100);
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!opened && elapsed >= OPENED_AT) setOpened(true);
  }, [elapsed, opened]);

  useEffect(() => {
    if (opened && elapsed >= SEQUENCE_END) onComplete();
  }, [elapsed, onComplete, opened]);

  const openedElapsed = Math.max(0, elapsed - OPENED_AT);
  const openedPhase: "heading" | "scroll" | "return" = openedElapsed < HEADING_HOLD_MS ? "heading" : openedElapsed < SCROLL_END_MS ? "scroll" : "return";
  const listIsFocused = !opened && elapsed >= FOCUS_AT;
  const listIsPressed = !opened && elapsed >= PRESS_AT;
  const cursorPhase = reduceMotion || listIsPressed ? "pressed" : listIsFocused ? "moving" : "idle";
  const listScale = listIsFocused ? 2.65 : 1;
  const openedScale = openedPhase === "return" ? 1 : 2.45;

  return (
    <main className="relative flex h-full min-h-[520px] w-full items-center justify-center overflow-x-auto bg-transparent font-google-sans" aria-label="Gmail inbox and opened message">
      <AnimatePresence mode="wait" initial={false}>
        {!opened ? (
          <motion.div
            key="gmail-list"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0, scale: listScale }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ opacity: { duration: 0.35 }, x: { duration: 0.35 }, scale: { duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] } }}
            style={{ transformOrigin: "57% 22%" }}
            className="relative h-[720px] w-[1136px] shrink-0"
          >
            <GmailInterface opened={false} onOpen={() => setOpened(true)} />
            <motion.span
              aria-hidden="true"
              animate={cursorPhase === "idle" ? { left: "17%", top: "104%" } : { left: "57%", top: "23%" }}
              transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)] ${cursorPhase === "pressed" ? "scale-95" : ""}`}
            >
              <MousePointer2 className="h-8 w-8 fill-white stroke-[1.8] sm:h-10 sm:w-10" />
              {cursorPhase === "pressed" ? <motion.span initial={{ opacity: 0, scale: 0.45 }} animate={{ opacity: [0, 0.9, 0], scale: [0.45, 1.2, 1.65] }} transition={{ duration: 0.55 }} className="absolute -left-2 -top-2 h-10 w-10 rounded-full border border-[#0B74DE]/65" /> : null}
            </motion.span>
          </motion.div>
        ) : (
          <motion.div
            key="gmail-opened"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: openedScale }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ opacity: { duration: 0.38 }, scale: { duration: reduceMotion ? 0 : openedPhase === "return" ? 1.05 : 1.1, ease: [0.22, 1, 0.36, 1] } }}
            style={{ transformOrigin: "57% 13%" }}
            className="h-[720px] w-[1136px] shrink-0"
          >
            <GmailInterface opened onOpen={() => undefined} openedPhase={openedPhase} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
