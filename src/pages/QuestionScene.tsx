import { motion } from 'framer-motion';
import {
  BookOpen,
  ClipboardList,
  Database,
  FileClock,
  FileText,
  Landmark,
  ReceiptText,
} from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';

const sources = [
  { name: 'Provider recovery report', detail: 'Reported recovery amount', icon: FileText },
  { name: 'Amazon settlement records', detail: 'Settlement activity', icon: ReceiptText },
  { name: 'Inventory movement records', detail: 'Units and adjustments', icon: Database },
  { name: 'Amazon case history', detail: 'Prior decisions and responses', icon: ClipboardList },
  { name: 'Payout records', detail: 'Funds movement', icon: Landmark },
  { name: 'Accounting ledger', detail: 'Recorded treatment', icon: BookOpen },
];

const positionRows = [
  ['Reported recovery', '$42,800'],
  ['Current state', 'Unverified'],
  ['Owner', 'Not established'],
  ['Closure', 'Not established'],
];

export default function QuestionScene() {
  usePageMeta({
    title: 'The Unresolved Financial Question | Margin',
    description: 'A simulated Margin case-opening scene showing why a reported recovery is not yet a financial position.',
    url: '/question-scene',
    robots: 'noindex, nofollow',
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#FBFAF7] px-5 py-10 text-[#182026] sm:px-8 sm:py-14 lg:flex lg:items-center lg:py-16">
      <div className="mx-auto w-full max-w-[1120px]">
        <header className="flex items-center justify-between border-b border-[#DDE3E3] pb-4 text-[10px] font-medium tracking-[0.12em] text-[#7B8588] sm:text-[11px]">
          <span>Margin · Financial position</span>
          <span className="hidden sm:inline">Case opening · Q1</span>
        </header>

        <section className="mx-auto max-w-[980px] pt-14 text-center sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="font-google-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A8588]">The unresolved financial question</p>
            <h1 className="mx-auto mt-4 max-w-[760px] font-lora text-[38px] font-normal leading-[1.05] tracking-[-0.045em] text-[#182026] sm:text-[54px] md:text-[64px]">Financial question requiring an established position</h1>
            <p className="mx-auto mt-5 text-[14px] font-medium text-[#667277] sm:text-[16px]">FBA inventory reimbursement — Q1</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.5 }} className="mx-auto mt-12 max-w-[760px] border-y border-[#CBD6D7] py-5 text-left sm:mt-16 sm:py-6">
            <div className="grid gap-0 sm:grid-cols-4">
              {positionRows.map(([label, value], index) => (
                <div key={label} className={`py-3 sm:px-5 sm:py-1 ${index > 0 ? 'border-t border-[#E0E6E5] sm:border-l sm:border-t-0' : ''}`}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#879194]">{label}</p>
                  <p className={`mt-2 text-[15px] font-medium tracking-tight ${index === 0 ? 'text-[#182026]' : 'text-[#687579]'}`}>{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }} className="mx-auto mt-10 max-w-[560px] font-lora text-[22px] leading-[1.2] tracking-[-0.025em] text-[#303D42] sm:mt-12 sm:text-[28px]">A reported number is not yet a financial position.</motion.p>
        </section>

        <section aria-labelledby="source-records-title" className="mx-auto mt-14 max-w-[980px] text-left sm:mt-20">
          <div className="flex items-end justify-between gap-4 border-b border-[#CBD6D7] pb-3">
            <div>
              <p className="font-google-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#879194]">Evidence entering the case</p>
              <h2 id="source-records-title" className="mt-2 text-[16px] font-medium tracking-tight text-[#27343A] sm:text-[18px]">Source records received · position not yet established</h2>
            </div>
            <FileClock className="hidden h-5 w-5 text-[#9AA5A7] sm:block" strokeWidth={1.5} />
          </div>
          <div className="divide-y divide-[#E1E6E5]">
            {sources.map(({ name, detail, icon: Icon }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72 + index * 0.16, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[58px] items-center gap-3 py-3 sm:gap-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#EEF1EF] text-[#6F7D7F]"><Icon className="h-4 w-4" strokeWidth={1.6} /></span>
                <span className="min-w-0 flex-1"><span className="block text-[13px] font-medium text-[#303D42] sm:text-[14px]">{name}</span><span className="mt-0.5 block text-[11px] text-[#8A9597]">{detail}</span></span>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.08em] text-[#A0AAAB]">Received · unqualified</span>
              </motion.div>
            ))}
          </div>
        </section>

        <p className="mx-auto mt-12 max-w-[620px] text-center text-[12px] leading-6 text-[#849092] sm:mt-16 sm:text-[13px]">Margin begins by establishing what the records support, what remains uncertain, and who is responsible for the next decision.</p>
      </div>
    </main>
  );
}
