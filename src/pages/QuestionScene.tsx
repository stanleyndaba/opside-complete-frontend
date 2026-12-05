import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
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

const introText = 'Q1 close exception: finance sign-off blocked';
const sourceTitleText = 'Source records received';

type SceneStage = 'intro' | 'notification' | 'sources' | 'resurfaced';

export type IntroductionSceneProps = {
  onInvestigate?: () => void;
};

export function IntroductionScene({ onInvestigate }: IntroductionSceneProps = {}) {
  const [expanded, setExpanded] = useState(false);
  const [investigationRequested, setInvestigationRequested] = useState(false);
  const [investigateCursorActive, setInvestigateCursorActive] = useState(false);
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState<SceneStage>('intro');
  const [visibleSourceCount, setVisibleSourceCount] = useState(0);
  const [typedIntro, setTypedIntro] = useState('');
  const [typedSourceTitle, setTypedSourceTitle] = useState('');
  const notificationRef = useRef<HTMLElement | null>(null);
  const investigateButtonRef = useRef<HTMLButtonElement | null>(null);
  const [investigateCursorTarget, setInvestigateCursorTarget] = useState({ left: 0, top: 0 });

  usePageMeta({
    title: 'The Unresolved Financial Question | Margin',
    description: 'A simulated Margin notification showing an unresolved financial question.',
    url: '/question-scene',
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    if (stage !== 'intro') return;

    let index = 0;
    let transitionTimer: number | undefined;
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedIntro(introText.slice(0, index));

      if (index === introText.length) {
        window.clearInterval(typingTimer);
        transitionTimer = window.setTimeout(() => setStage('notification'), 420);
      }
    }, 42);

    return () => {
      window.clearInterval(typingTimer);
      if (transitionTimer) window.clearTimeout(transitionTimer);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== 'notification') return;

    const timer = window.setTimeout(() => {
      setExpanded(true);
    }, 1350);

    return () => window.clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'notification' || !expanded) return;

    const timer = window.setTimeout(() => {
      setStage('sources');
      setExpanded(false);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [expanded, stage]);

  useEffect(() => {
    if (stage !== 'sources') return;

    setVisibleSourceCount(0);
    setTypedSourceTitle('');
    let count = 0;
    let titleIndex = 0;
    let titleTimer: number | undefined;
    let sourceTimer: number | undefined;
    let resurfacingTimer: number | undefined;

    titleTimer = window.setInterval(() => {
      titleIndex += 1;
      setTypedSourceTitle(sourceTitleText.slice(0, titleIndex));

      if (titleIndex === sourceTitleText.length) {
        window.clearInterval(titleTimer);
        sourceTimer = window.setInterval(() => {
          count += 1;
          setVisibleSourceCount(count);

          if (count === sources.length) {
            window.clearInterval(sourceTimer);
            resurfacingTimer = window.setTimeout(() => {
              setExpanded(true);
              setStage('resurfaced');
            }, 700);
          }
        }, 700);
      }
    }, 48);

    return () => {
      if (titleTimer) window.clearInterval(titleTimer);
      if (sourceTimer) window.clearInterval(sourceTimer);
      if (resurfacingTimer) window.clearTimeout(resurfacingTimer);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== 'resurfaced' || !onInvestigate) return;

    const timer = window.setTimeout(() => {
      const notificationBounds = notificationRef.current?.getBoundingClientRect();
      const buttonBounds = investigateButtonRef.current?.getBoundingClientRect();
      if (!notificationBounds || !buttonBounds) return;
      setInvestigateCursorTarget({
        left: buttonBounds.left - notificationBounds.left + buttonBounds.width / 2,
        top: buttonBounds.top - notificationBounds.top + buttonBounds.height / 2,
      });
      setInvestigateCursorActive(true);
    }, 2100);

    return () => window.clearTimeout(timer);
  }, [onInvestigate, stage]);

  const toggleDetails = () => {
    setExpanded((current) => !current);
  };

  const startInvestigation = () => {
    setExpanded(true);
    setInvestigationRequested(true);
    onInvestigate?.();
  };

  const notification = (
    <motion.section
      key={`notification-${stage}`}
      ref={notificationRef}
      aria-label="Financial question notification"
      initial={{ opacity: 0, y: -42, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.985 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[8px] border border-[#CDD8D9] bg-white shadow-[0_18px_48px_rgba(43,56,58,0.12)]"
    >
      <div className="flex items-start gap-3 px-4 py-4 sm:px-5 sm:py-5">
        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-[#EEF1EF] text-[#687779]">
          <FileText className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1 text-left">
          <h1 className="text-[15px] font-medium leading-5 tracking-tight text-[#26343A] sm:text-[16px]">
            Q1 close exception: Example Holdings Inc. Amazon US reimbursement for ASIN B0MARGIN42 cannot be matched to payout
          </h1>
          <p className="mt-1 text-[12px] text-[#778487]">Finance sign-off requested · 12 days open · 6 follow-ups · 3 owners</p>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-[#778487]">
          <button
            type="button"
            aria-label={expanded ? 'Collapse notification details' : 'Open notification details'}
            onClick={toggleDetails}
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
            <p className="mb-5 text-[12px] font-medium text-[#566568]">
            Example Holdings Inc. · Amazon US · ASIN B0MARGIN42 · 38 units · provider case 1842
          </p>
          <div className="space-y-4 border-b border-[#E2E7E6] pb-5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 8 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2F80ED] text-white">
                <Check className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[10px] text-[#929D9E]">Provider reports</p>
                <p className="mt-1 text-[14px] font-medium text-[#27353A]">$42,800 recovered</p>
              </div>
            </motion.div>
            {[
              ['Amazon case', 'Approved'],
              ['Settlement', 'Partially matched'],
              ['Payout', 'Not found'],
              ['Ledger', 'No clear receipt'],
              ['Current state', 'Finance sign-off blocked'],
              ['Owner', 'Controller review requested'],
              ['Closure', 'Not established'],
            ].map(([label, value], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 8 }}
                transition={{ duration: 0.4, delay: 0.58 + index * 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pl-8"
              >
                <p className="text-[10px] text-[#929D9E]">{label}</p>
                <p className="mt-1 text-[14px] font-medium text-[#27353A]">{value}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <motion.button
              type="button"
              onClick={startInvestigation}
              ref={investigateButtonRef}
              aria-pressed={investigationRequested}
              tabIndex={expanded ? 0 : -1}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 8 }}
              transition={{ duration: 0.4, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[5px] border border-[#182026] bg-[#182026] px-3.5 py-2 text-[12px] font-medium text-white shadow-[0_5px_12px_rgba(24,32,38,0.18)] transition-colors hover:border-black hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0] focus-visible:ring-offset-2"
            >
              {investigationRequested ? 'Investigation ready' : 'Investigate'}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </motion.button>
          </div>
          {investigationRequested ? (
            <p className="mt-2 text-right text-[10px] text-[#6D918D]" role="status">
              The investigation workspace will open from this entry point when the flow is connected.
            </p>
          ) : null}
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

      {stage === 'notification' && !expanded ? (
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
      ) : null}
      {stage === 'resurfaced' && investigateCursorActive ? (
        <motion.div
          aria-hidden="true"
          initial={{ left: '105%', top: '105%', opacity: 0 }}
          animate={{ left: investigateCursorTarget.left, top: investigateCursorTarget.top, opacity: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            setInvestigateCursorActive(false);
            startInvestigation();
          }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 text-[#202124] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
        >
          <MousePointer2 className="h-6 w-6 fill-white" strokeWidth={1.8} />
          <motion.span
            className="absolute -left-1 -top-1 h-8 w-8 rounded-full border border-[#6D918D]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 1.2] }}
            transition={{ delay: 0.95, duration: 0.38, times: [0, 0.5, 1] }}
          />
        </motion.div>
      ) : null}
    </motion.section>
  );

  const receivedTimeline = (
    <motion.section
      key="received-timeline"
      aria-label="Source records received"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="px-2 py-6 text-left sm:px-5 sm:py-8"
    >
      <h2 className="text-[17px] font-medium tracking-tight text-[#182026]" aria-label={sourceTitleText}>
        {typedSourceTitle}
        {typedSourceTitle.length < sourceTitleText.length ? <span aria-hidden="true" className="ml-1 inline-block h-5 w-px translate-y-1 bg-[#6D918D]" /> : null}
      </h2>
      <div className="mt-7 ml-3 pl-9">
        {sources.slice(0, visibleSourceCount).map(({ name }) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[54px] items-center pb-4 last:pb-0"
          >
            <span className="absolute -left-[39px] flex h-4 w-4 items-center justify-center rounded-full bg-[#2F855A] text-white shadow-[0_3px_8px_rgba(47,133,90,0.24)]">
              <Check className="h-2.5 w-2.5" strokeWidth={2.4} />
            </span>
            <span className="text-[13px] text-[#182026]">{name}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );

  const dismissed = (
    <motion.section
      key="dismissed-question"
      aria-label="Dismissed financial question"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[8px] border border-[#CDD8D9] bg-white px-5 py-5 text-left shadow-[0_14px_36px_rgba(43,56,58,0.08)]"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#929D9E]">
        Financial question dismissed
      </p>
      <p className="mt-2 text-[13px] leading-5 text-[#566568]">
        FBA inventory reimbursement — Q1 remains unexamined.
      </p>
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="mt-4 text-[12px] font-medium text-[#6D918D] underline decoration-[#B7CAC6] underline-offset-4 transition-colors hover:text-[#587C78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0] focus-visible:ring-offset-2"
      >
        Restore question
      </button>
    </motion.section>
  );

  const intro = (
    <motion.div
      key="intro"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="px-1 text-left text-[22px] leading-8 tracking-[-0.02em] text-[#354449] sm:text-[25px]"
      aria-label={introText}
    >
      {typedIntro}
      <span aria-hidden="true" className="ml-1 inline-block h-6 w-px translate-y-1 bg-[#6D918D] sm:h-7" />
    </motion.div>
  );

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#FBFAF7] px-5 py-10 font-google-sans text-[#182026] sm:px-8">
      <div className="relative w-full max-w-[700px]">
        <AnimatePresence mode="wait">
          {stage === 'intro' ? intro : stage === 'sources' ? receivedTimeline : visible ? notification : dismissed}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default IntroductionScene;
