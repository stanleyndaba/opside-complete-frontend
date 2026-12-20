import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AccountingIntegrationField } from "./Index";

export default function ErpSystems() {
  const text = "Designed to work alongside your Amazon reports, Bank/ERP systems, accounting platform and warehouse systems.";
  const reduceMotion = useReducedMotion() ?? false;
  const [visibleText, setVisibleText] = useState(reduceMotion ? text : "");

  useEffect(() => {
    if (reduceMotion) {
      setVisibleText(text);
      return;
    }
    setVisibleText("");
    let index = 0;
    let interval: number | undefined;
    const startDelay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1;
        setVisibleText(text.slice(0, index));
        if (index >= text.length) window.clearInterval(interval);
      }, 34);
    }, 520);
    return () => {
      window.clearTimeout(startDelay);
      if (interval) window.clearInterval(interval);
    };
  }, [reduceMotion, text]);

  return (
    <main className="flex min-h-screen items-center overflow-hidden bg-[#F3F2EF]">
      <div className="w-full">
        <p aria-label={text} className="mx-auto mb-8 max-w-[900px] px-5 text-center font-google-sans text-[17px] leading-6 tracking-[-0.02em] text-[#182026] sm:text-[20px] sm:leading-7 md:text-[24px] md:leading-8">
          {visibleText}
          <motion.span aria-hidden="true" className="ml-0.5 inline-block h-[0.9em] w-px translate-y-[0.12em] bg-[#182026]" animate={reduceMotion ? undefined : { opacity: [1, 0, 1] }} transition={{ duration: 0.86, repeat: Infinity, ease: "linear" }} />
        </p>
        <section aria-label="Connected systems carousel" className="w-full">
          <AccountingIntegrationField carouselOnAllScreens softTileBorders />
        </section>
      </div>
    </main>
  );
}
