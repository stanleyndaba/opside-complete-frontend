import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AccountingIntegrationField } from "./Index";

export default function ErpSystems() {
  const text = "Designed to work alongside your Amazon reports, Bank/ERP systems, accounting platform and warehouse systems.";
  const reduceMotion = useReducedMotion() ?? false;
  const fadeDuration = reduceMotion ? 0 : 0.6;
  const blankDuration = reduceMotion ? 0 : 500;
  const [carouselVisible, setCarouselVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const textStartDelay = blankDuration + fadeDuration * 1000 + 250;
    const showCarouselTimer = window.setTimeout(() => setCarouselVisible(true), blankDuration);
    const showTextTimer = window.setTimeout(() => setTextVisible(true), textStartDelay);
    const hideTextTimer = window.setTimeout(() => setTextVisible(false), textStartDelay + fadeDuration * 1000 + 1500);
    const hideCarouselTimer = window.setTimeout(
      () => setCarouselVisible(false),
      textStartDelay + fadeDuration * 2000 + 1500 + 700,
    );
    return () => {
      window.clearTimeout(showCarouselTimer);
      window.clearTimeout(showTextTimer);
      window.clearTimeout(hideTextTimer);
      window.clearTimeout(hideCarouselTimer);
    };
  }, [blankDuration, fadeDuration]);

  return (
    <main className="flex min-h-screen items-center overflow-hidden bg-[#F3F2EF]">
      <div className="w-full">
        <motion.p
          aria-label={text}
          className="mx-auto mb-8 max-w-[900px] px-5 text-center font-google-sans text-[17px] leading-6 tracking-[-0.02em] text-[#182026] sm:text-[20px] sm:leading-7 md:text-[24px] md:leading-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: textVisible ? 1 : 0 }}
          transition={{ duration: fadeDuration, ease: [0.22, 1, 0.36, 1] }}
        >
          {text}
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
