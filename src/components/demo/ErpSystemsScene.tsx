import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CarouselOrchestrationDiagram, type ErpDiagramPhase } from "@/pages/OrchestrationView";

export function ErpSystemsScene({ onComplete }: { onComplete?: () => void }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ErpDiagramPhase>("hub");
  useEffect(() => {
    if (reduceMotion) {
      setPhase("finished");
      const completeTimer = window.setTimeout(() => onComplete?.(), 1400);
      return () => window.clearTimeout(completeTimer);
    }

    const sequence: [ErpDiagramPhase, number][] = [
      ["icons", 1100],
      ["icon-hold", 3100],
      ["icons-exit", 4600],
      ["cards", 5500],
      ["focus-first", 9000],
      ["scroll", 10500],
      ["scroll-hold", 15000],
      ["zoom-out", 16500],
      ["finished", 17400],
    ];
    const timers = sequence.map(([nextPhase, delay]) => window.setTimeout(() => setPhase(nextPhase), delay));
    timers.push(window.setTimeout(() => onComplete?.(), 18200));
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete, reduceMotion]);

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-transparent px-5 py-6 font-google-sans text-[#182026] sm:px-8 sm:py-8">
      <div className="pointer-events-none fixed inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(rgba(156,163,175,0.32) 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center">
        <CarouselOrchestrationDiagram className="h-[min(680px,86svh)] min-h-[560px]" phase={phase} />
      </div>
    </main>
  );
}
