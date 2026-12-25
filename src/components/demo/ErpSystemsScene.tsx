import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { CarouselOrchestrationDiagram } from "@/pages/OrchestrationView";

export function ErpSystemsScene({ onComplete }: { onComplete?: () => void }) {
  const reduceMotion = useReducedMotion() ?? false;
  useEffect(() => {
    const completeTimer = window.setTimeout(() => onComplete?.(), reduceMotion ? 3700 : 5350);
    return () => window.clearTimeout(completeTimer);
  }, [onComplete, reduceMotion]);

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-transparent px-5 py-6 font-google-sans text-[#182026] sm:px-8 sm:py-8">
      <div className="pointer-events-none fixed inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(rgba(156,163,175,0.32) 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center">
        <CarouselOrchestrationDiagram className="h-[min(680px,86svh)] min-h-[560px]" />
      </div>
    </main>
  );
}
