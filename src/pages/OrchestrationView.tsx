import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileCheck2,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

type Source = {
  name: string;
  detail: string;
  icon?: LucideIcon;
  logos?: { src: string; alt: string }[];
};

const sources: Source[] = [
  { name: "Amazon reports", detail: "Orders · fees · inventory · reimbursements", icon: Database, logos: [{ src: "/amazon-logo-transparent-circle.png", alt: "Amazon" }] },
  { name: "Bank & settlement", detail: "Payouts · deposits · settlement lines", icon: Landmark },
  { name: "ERP & accounting", detail: "Ledger · chart of accounts · close", icon: ClipboardCheck, logos: [{ src: "/quickbooks.png", alt: "QuickBooks" }, { src: "/xero.png", alt: "Xero" }] },
  { name: "Warehouse & 3PL", detail: "Receiving · inventory · carrier events", icon: Boxes },
  { name: "Evidence channels", detail: "Email · case records · shared files", icon: FileCheck2, logos: [{ src: "/gmailicon.png", alt: "Gmail" }, { src: "/Driveboy.png", alt: "Google Drive" }] },
];

function SourceRow({ source, index, reduceMotion }: { source: Source; index: number; reduceMotion: boolean }) {
  const Icon = source.icon ?? Database;
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.24 + index * 0.09 }}
      className="flex min-h-[68px] items-center gap-3 rounded-xl border border-[#E3E8E9] bg-white px-3.5 py-3 shadow-[0_3px_12px_rgba(33,48,55,0.035)] sm:px-4"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F4F4] text-[#586A70]"><Icon className="h-[17px] w-[17px]" strokeWidth={1.7} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold text-[#29373C]">{source.name}</span>
        <span className="mt-0.5 block text-[10px] leading-4 text-[#78868A]">{source.detail}</span>
      </span>
      {source.logos ? <span className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-label={source.logos.map((logo) => logo.alt).join(", ")}>
        {source.logos.map((logo) => <span key={logo.src} className="flex h-7 w-7 items-center justify-center rounded-md border border-[#EDF0F0] bg-white p-1"><img src={logo.src} alt={logo.alt} className="h-full w-full object-contain" /></span>)}
      </span> : null}
    </motion.div>
  );
}

export default function OrchestrationView() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F7F6] font-google-sans text-[#182026]">
      <div className="pointer-events-none fixed inset-0 opacity-[0.32] [background-image:radial-gradient(#C5CFCE_0.7px,transparent_0.7px)] [background-size:22px_22px]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-7 lg:px-12">
        <header className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[-0.02em] text-[#303D41] transition-colors hover:text-[#245BFF]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3E3] bg-white"><ArrowDown className="h-3.5 w-3.5 rotate-90" /></span>
            Landing page
          </Link>
          <span className="rounded-full border border-[#DCE3E1] bg-white/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6D7B7E]">Orchestration concept</span>
        </header>

        <section className="mx-auto w-full max-w-[1180px] flex-1 py-9 sm:py-12 lg:py-14" aria-labelledby="orchestration-title">
          <div className="mx-auto mb-8 max-w-[820px] text-center sm:mb-10">
            <motion.h1 id="orchestration-title" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.06 }} className="mx-auto mt-0 max-w-[760px] font-lora text-[34px] font-normal leading-[1.04] tracking-[-0.045em] text-[#202B30] sm:text-[46px] md:text-[54px]">
              Designed to work alongside your existing systems.
            </motion.h1>
            <motion.p initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.14 }} className="mx-auto mt-4 max-w-[680px] text-[13px] leading-6 text-[#627176] sm:text-[15px] sm:leading-7">
              Margin connects relevant records across Amazon, your bank, ERP and warehouse environment—so the evidence and financial consequences can be examined together, without replacing the systems already doing their jobs.
            </motion.p>
          </div>

          <div className="relative rounded-[24px] border border-[#DDE4E3] bg-[#FAFBFA]/95 p-4 shadow-[0_22px_70px_rgba(34,47,53,0.075)] sm:rounded-[30px] sm:p-6 lg:p-8">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#E7EBEA] pb-4 sm:mb-7 sm:pb-5">
              <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#748286]">One connected evidence path</p><p className="mt-1 text-[11px] text-[#8A9699]">Illustrative view · access scoped to the agreed work</p></div>
              <span className="hidden items-center gap-1.5 rounded-full border border-[#DDE8E3] bg-[#F4F8F5] px-2.5 py-1.5 text-[9px] font-semibold text-[#557467] sm:inline-flex"><CheckCircle2 className="h-3 w-3" />Existing systems stay in place</span>
            </div>

            <div className="relative grid items-center gap-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] lg:gap-12">
              <div className="relative z-10 space-y-2.5">
                <p className="mb-2 pl-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#879397]">Your existing environment</p>
                {sources.map((source, index) => <SourceRow key={source.name} source={source} index={index} reduceMotion={reduceMotion} />)}
              </div>

              <div className="relative z-10 flex min-h-[150px] items-center justify-center lg:min-h-[380px]">
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.72, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 18, delay: 0.32 }}
                  className="relative flex min-h-[142px] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-[26px] border border-[#CDD8D7] bg-white px-6 py-8 shadow-[0_15px_42px_rgba(30,48,55,0.12)] lg:min-h-[190px]"
                >
                  <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { opacity: [0.2, 0.5, 0.2], scale: [0.96, 1.035, 0.96] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute -inset-2 rounded-[30px] border border-[#A9C5C4]/70" />
                  <div className="relative flex items-center gap-4">
                    <motion.div initial={reduceMotion ? false : { scale: 0.6, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 230, damping: 14, delay: 0.53 }} className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl bg-[#F1F4F3] p-3.5 shadow-inner">
                      <img src="/logoimagetwo.png" alt="" className="h-full w-full object-contain" />
                    </motion.div>
                    <p className="font-lora text-[34px] leading-none tracking-[-0.045em] text-[#1F292D]">Margin</p>
                  </div>
                </motion.div>
              </div>

              <svg className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block" viewBox="0 0 1000 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M565 72 C650 72 660 260 755 260 M565 178 C650 178 670 260 755 260 M565 260 H755 M565 342 C650 342 670 260 755 260 M565 448 C650 448 660 260 755 260" stroke="#C9D5D3" strokeWidth="1.4" strokeDasharray="4 7" />
                {[0, 1, 2].map((particle) => <motion.circle key={particle} r="4" fill={particle === 1 ? "#245BFF" : "#5D8A79"} animate={reduceMotion ? undefined : { cx: [565, 650, 755], cy: [260, 250, 260], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.8, delay: particle * 0.82, repeat: Infinity, ease: "linear" }} />)}
              </svg>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 text-[9px] text-[#8B9699]">
              <span>Read-only access is the starting point where supported.</span>
              <span className="hidden sm:inline-flex">Relevance before access</span>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-center border-t border-[#E3E8E7] pt-4 text-[9px] text-[#899497]">
          Concept preview · /orchestration-view
        </footer>
      </div>
    </main>
  );
}
