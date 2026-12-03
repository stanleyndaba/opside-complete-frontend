import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  ClipboardList,
  Database,
  FileText,
  Landmark,
  MousePointer2,
  ReceiptText,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';

const sources = [
  { name: 'Provider recovery report', icon: FileText },
  { name: 'Amazon settlement records', icon: ReceiptText },
  { name: 'Inventory movement records', icon: Database },
  { name: 'Amazon case history', icon: ClipboardList },
  { name: 'Payout records', icon: Landmark },
  { name: 'Accounting ledger', icon: BookOpen },
];

export default function QuestionScene() {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const hasExpanded = useRef(false);

  usePageMeta({
    title: 'The Unresolved Financial Question | Margin',
    description: 'A simulated Margin notification showing an unresolved financial question.',
    url: '/question-scene',
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!hasExpanded.current) {
        hasExpanded.current = true;
        setExpanded(true);
      }
    }, 1350);
    return () => window.clearTimeout(timer);
  }, []);

  const openDetails = () => {
    hasExpanded.current = true;
    setExpanded(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#FBFAF7] px-5 py-10 text-[#182026] sm:px-8">
      <div className="relative w-full max-w-[620px]">
        {visible ? (
          <motion.section
            aria-label="Financial question notification"
            initial={{ opacity: 0, y: -42, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[8px] border border-[#CDD8D9] bg-white shadow-[0_18px_48px_rgba(43,56,58,0.12)]"
          >
            <div className="flex items-start gap-3 px-4 py-4 sm:px-5 sm:py-5">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF1EF] text-[#687779]">
                <FileText className="h-4 w-4" strokeWidth={1.6} />
              </span>
              <div className="min-w-0 flex-1 text-left">
                <h1 className="text-[15px] font-medium leading-5 tracking-tight text-[#26343A] sm:text-[16px]">
                  FBA inventory reconciliation
                </h1>
                <p className="mt-1 text-[12px] text-[#778487]">FBA inventory reimbursement — Q1</p>
              </div>
              <div className="flex shrink-0 items-center gap-1 text-[#778487]">
                <button
                  type="button"
                  aria-label={expanded ? 'Collapse notification details' : 'Open notification details'}
                  onClick={openDetails}
                  className="rounded-full p-2 transition-colors hover:bg-[#F0F3F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0]"
                >
                  <motion.span
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="block"
                  >
                    <ChevronDown className="h-5 w-5" strokeWidth={1.7} />
                  </motion.span>
                </button>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => setVisible(false)}
                  className="rounded-full p-2 transition-colors hover:bg-[#F0F3F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0]"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <motion.div
              initial={false}
              animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-[#E2E7E6] px-4 pb-4 pt-4 text-left sm:px-5 sm:pb-5">
                <p className="mb-2 text-[11px] leading-4 text-[#929D9E]">
                  The reported recovery still needs to be established against the underlying records.
                </p>
                <p className="mb-4 text-[12px] font-medium text-[#566568]">
                  FBA inventory reimbursement — Q1
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-[#E2E7E6] pb-4 sm:grid-cols-4">
                  <div>
                    <p className="text-[10px] text-[#929D9E]">Provider reports</p>
                    <p className="mt-1 text-[14px] font-medium text-[#27353A]">$42,800 recovered</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#929D9E]">Current state</p>
                    <p className="mt-1 text-[14px] font-medium text-[#687779]">Unverified</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#929D9E]">Owner</p>
                    <p className="mt-1 text-[14px] font-medium text-[#687779]">Not established</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#929D9E]">Closure</p>
                    <p className="mt-1 text-[14px] font-medium text-[#687779]">Not established</p>
                  </div>
                </div>
                <p className="py-4 font-lora text-[19px] leading-6 tracking-[-0.02em] text-[#354449]">
                  A reported number is not yet a financial position.
                </p>
                <div className="border-t border-[#E2E7E6] pt-3">
                  <p className="mb-2 text-[10px] font-semibold text-[#929D9E]">
                    Source records received · unqualified
                  </p>
                  {sources.map(({ name, icon: Icon }) => (
                    <div
                      key={name}
                      className="flex items-center gap-2 border-b border-[#EEF1F0] py-2 last:border-0"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#879596]" strokeWidth={1.6} />
                      <span className="text-[12px] text-[#566568]">{name}</span>
                      <span className="ml-auto text-[10px] text-[#A1AAAB]">Received</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: expanded ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="border-t border-[#EEF1F0] px-4 py-2 text-[11px] text-[#929D9E] sm:px-5"
            >
              Open to inspect the records behind the number
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 text-[#202124] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
              initial={{ right: 280, top: 190, opacity: 0 }}
              animate={{
                right: [280, 280, 70],
                top: [190, 190, 25],
                opacity: [0, 1, 1],
              }}
              transition={{ duration: 1.05, times: [0, 0.18, 1], ease: 'easeOut' }}
            >
              <MousePointer2 className="h-6 w-6 fill-white" strokeWidth={1.8} />
              <motion.span
                className="absolute -left-1 -top-1 h-8 w-8 rounded-full border border-[#6D918D]"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0, 0.8, 0], scale: [0.5, 0.5, 1, 1.2] }}
                transition={{ delay: 0.98, duration: 0.38, times: [0, 0.35, 0.65, 1] }}
              />
            </motion.div>
          </motion.section>
        ) : null}
      </div>
    </main>
  );
}
