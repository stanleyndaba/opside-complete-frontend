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
      className="relative w-full bg-white px-3 py-3 font-google-sans text-[#182026] sm:px-8 sm:py-5"
    >
      <header className="px-1 pb-2 text-left text-[#6D7478] sm:px-2 sm:pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#929D9E]">Close exception · Provider case 1842</p>
            <h1 className="mt-1 text-[17px] font-normal leading-tight tracking-[-0.025em] text-[#26343A] sm:text-[20px]">Q1 reimbursement cannot be matched to payout</h1>
            <p className="mt-1 text-[11px] text-[#778487] sm:text-[12px]">Example Holdings Inc. · Amazon US · ASIN B0MARGIN42 · 12 days open · 6 follow-ups · 3 owners</p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-[#778487]">
            <button
              type="button"
              aria-label={expanded ? 'Collapse notification details' : 'Open notification details'}
              onClick={toggleDetails}
              className="rounded-full p-2 transition-colors hover:bg-[#F0F3F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0]"
            >
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }} className="block">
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
      </header>

      <section aria-label="Resolution workflow steps" className="mt-2 bg-white px-2 py-4 text-left sm:mt-3 sm:px-5 sm:py-6 lg:px-8 lg:py-7">
        <div className="relative pl-8 sm:pl-10 lg:pl-12">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key="reported-recovery"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative flex items-center gap-2 pb-5 sm:pb-6"
            >
              <span className="relative z-10 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#4B5358] text-white">
                <Check className="h-[5px] w-[5px]" strokeWidth={3} />
              </span>
              <div>
                <h2 className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]">Provider-reported recovery</h2>
                <p className="mt-1 text-[11px] text-[#7E8589] sm:text-[13px]">$42,800 reported recovered</p>
              </div>
            </motion.div>

            {expanded ? <motion.div key="reconcile" initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} className="relative ml-1 border-l border-[#E4E8E9] pb-5 pl-5 sm:ml-2 sm:pb-6 sm:pl-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="relative z-10 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#4B5358] text-white"><Check className="h-[5px] w-[5px]" strokeWidth={3} /></span>
                <h2 className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]">Reconciling source records</h2>
                <span className="text-[11px] text-[#7E8589] sm:text-[13px]">Amazon case · Settlement · Payout · Ledger</span>
              </div>
              <p className="mt-2.5 max-w-[620px] text-[12px] leading-5 text-[#747C80] sm:text-[14px] sm:leading-6">The approved case cannot yet be matched to a payout or clear ledger receipt.</p>
            </motion.div> : null}

            {expanded ? <motion.div key="testing" initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} className="relative ml-7 border-l border-[#E4E8E9] pb-5 pl-6 sm:ml-12 sm:pb-6 sm:pl-10">
              <div className="flex items-center gap-2">
                <span className="relative z-10 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#4169D7] text-white"><Check className="h-[5px] w-[5px]" strokeWidth={3} /></span>
                <h2 className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]">Testing the supported position</h2>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Case approved', 'Settlement partial', 'Payout not found'].map((item) => <span key={item} className="inline-flex items-center rounded-[7px] border border-[#E6E9EA] bg-[#F4F6F7] px-2.5 py-1.5 text-[10px] text-[#6D7478] sm:px-3 sm:py-2 sm:text-[12px]">{item}</span>)}
              </div>
            </motion.div> : null}

            {expanded ? <motion.div key="open-position" initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} className="relative ml-7 border-l border-[#E4E8E9] pb-5 pl-6 text-[#A4AAAC] sm:ml-12 sm:pb-6 sm:pl-10">
              <div className="flex items-center gap-2">
                <span className="relative z-10 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full bg-[#4169D7] text-white"><Check className="h-[5px] w-[5px]" strokeWidth={3} /></span>
                <h2 className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]">Financial position remains open</h2>
              </div>
              <p className="mt-2 text-[11px] leading-4 text-[#747C80] sm:text-[14px] sm:leading-5">Finance sign-off blocked · Controller review requested · Closure not established.</p>
            </motion.div> : null}

            {expanded ? <motion.div key="approval-boundary" initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} className="relative ml-3 flex items-start gap-2 text-[#A4AAAC] sm:ml-7">
              <span className="relative z-10 mt-0.5 flex h-[10px] w-[10px] shrink-0 items-center justify-center rounded-full border border-[#B9BFC1] bg-[#FBFCFC]" />
              <div>
                <h2 className="text-[14px] font-medium leading-tight tracking-[-0.02em] sm:text-[16px]">Approval boundary</h2>
                <p className="mt-2 text-[11px] leading-4 sm:text-[14px] sm:leading-5">Finance review required before consequential action.</p>
              </div>
            </motion.div> : null}
          </AnimatePresence>

          <div className="mt-6 flex justify-end">
            <motion.button
              type="button"
              onClick={startInvestigation}
              ref={investigateButtonRef}
              aria-pressed={investigationRequested}
              tabIndex={expanded ? 0 : -1}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 8 }}
              transition={{ duration: 0.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[5px] border border-[#182026] bg-[#182026] px-3.5 py-2 text-[12px] font-medium text-white shadow-[0_5px_12px_rgba(24,32,38,0.18)] transition-colors hover:border-black hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA5A0] focus-visible:ring-offset-2"
            >
              {investigationRequested ? 'Investigation ready' : 'Investigate'}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </motion.button>
          </div>
          {investigationRequested ? <p className="mt-2 text-right text-[10px] text-[#6D918D]" role="status">The investigation workspace will open from this entry point when the flow is connected.</p> : null}
        </div>
      </section>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: expanded ? 0 : 1 }} transition={{ duration: 0.2 }} className="border-t border-[#EEF1F0] px-4 py-2 text-[11px] text-[#929D9E] sm:px-5">Open to inspect the records behind the number</motion.div>

      {stage === 'notification' && !expanded ? (
        <motion.div aria-hidden="true" className="pointer-events-none absolute z-10 text-[#202124] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]" initial={{ right: 280, top: 190, opacity: 0 }} animate={{ right: [280, 280, 70], top: [190, 190, 25], opacity: [0, 1, 1] }} transition={{ duration: 1.05, times: [0, 0.18, 1], ease: 'easeOut' }}>
          <MousePointer2 className="h-6 w-6 fill-white" strokeWidth={1.8} />
          <motion.span className="absolute -left-1 -top-1 h-8 w-8 rounded-full border border-[#6D918D]" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 0, 0.8, 0], scale: [0.5, 0.5, 1, 1.2] }} transition={{ delay: 0.98, duration: 0.38, times: [0, 0.35, 0.65, 1] }} />
        </motion.div>
      ) : null}
      {stage === 'resurfaced' && investigateCursorActive ? (
        <motion.div aria-hidden="true" initial={{ left: '105%', top: '105%', opacity: 0 }} animate={{ left: investigateCursorTarget.left, top: investigateCursorTarget.top, opacity: 1 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }} onAnimationComplete={() => { setInvestigateCursorActive(false); startInvestigation(); }} className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 text-[#202124] drop-shadow-[0_2px_3px_rgba(24,32,38,0.28)]">
          <MousePointer2 className="h-6 w-6 fill-white" strokeWidth={1.8} />
          <motion.span className="absolute -left-1 -top-1 h-8 w-8 rounded-full border border-[#6D918D]" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 1.2] }} transition={{ delay: 0.95, duration: 0.38, times: [0, 0.5, 1] }} />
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
