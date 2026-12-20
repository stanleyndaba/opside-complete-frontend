import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AccountingIntegrationField } from "@/components/landing/AccountingIntegrationField";

const statement = "Designed to work alongside your Amazon reports, Bank/ERP systems, accounting platform and warehouse systems.";

export function ErpSystemsScene({ onComplete }: { onComplete?: () => void }) {
  const reduceMotion = useReducedMotion() ?? false;
  const fadeDuration = reduceMotion ? 0 : 0.6;
  const blankDuration = reduceMotion ? 0 : 500;
  const [carouselVisible, setCarouselVisible] = useState(false);
  const [statementVisible, setStatementVisible] = useState(false);

  useEffect(() => {
    const statementStartDelay = blankDuration + fadeDuration * 1000 + 250;
    const showCarouselTimer = window.setTimeout(() => setCarouselVisible(true), blankDuration);
    const showStatementTimer = window.setTimeout(() => setStatementVisible(true), statementStartDelay);
    const hideStatementTimer = window.setTimeout(
      () => setStatementVisible(false),
      statementStartDelay + fadeDuration * 1000 + 1500,
    );
    const hideCarouselTimer = window.setTimeout(
      () => setCarouselVisible(false),
      statementStartDelay + fadeDuration * 2000 + 1500 + 700,
    );
    const completeTimer = window.setTimeout(
      () => onComplete?.(),
      statementStartDelay + fadeDuration * 3000 + 1500 + 700,
    );

    return () => {
      window.clearTimeout(showCarouselTimer);
      window.clearTimeout(showStatementTimer);
      window.clearTimeout(hideStatementTimer);
      window.clearTimeout(hideCarouselTimer);
      window.clearTimeout(completeTimer);
    };
  }, [blankDuration, fadeDuration, onComplete]);

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-6 py-10 font-google-sans text-[#182026] sm:px-10">
      <div className="w-full">
        <motion.p
          aria-label={statement}
          className="mx-auto mb-8 max-w-[820px] text-center text-[30px] font-[550] leading-[1.08] tracking-[-0.045em] text-[#18191A] sm:text-[48px] md:text-[58px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: statementVisible ? 1 : 0 }}
          transition={{ duration: fadeDuration, ease: [0.22, 1, 0.36, 1] }}
        >
          {statement}
        </motion.p>
        <section aria-label="Connected systems carousel" className="w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: carouselVisible ? 1 : 0 }}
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
