import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AccountingIntegrationField } from "@/components/landing/AccountingIntegrationField";
import { OrchestrationDiagram } from "@/pages/OrchestrationView";

export function ErpSystemsScene({ onComplete }: { onComplete?: () => void }) {
  const reduceMotion = useReducedMotion() ?? false;
  const fadeDuration = reduceMotion ? 0 : 0.6;
  const [carouselVisible, setCarouselVisible] = useState(false);

  useEffect(() => {
    const showCarouselTimer = window.setTimeout(() => setCarouselVisible(true), 500);
    const completeTimer = window.setTimeout(() => onComplete?.(), reduceMotion ? 3700 : 5350);
    return () => {
      window.clearTimeout(showCarouselTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, reduceMotion]);

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-transparent px-5 py-6 font-google-sans text-[#182026] sm:px-8 sm:py-8">
      <div className="pointer-events-none fixed inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(rgba(156,163,175,0.32) 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center">
        <OrchestrationDiagram className="h-[min(500px,54svh)] min-h-[400px]" />
        <section aria-label="Connected systems carousel" className="mt-12 w-full sm:mt-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: carouselVisible ? 1 : 0, y: carouselVisible ? 0 : 12 }}
            transition={{ duration: fadeDuration, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={!carouselVisible}
          >
            <AccountingIntegrationField carouselOnAllScreens softTileBorders fadeEntranceOnly />
          </motion.div>
        </section>
      </div>
    </main>
  );
}
