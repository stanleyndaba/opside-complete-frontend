import { ArrowLeft, ArrowRight, Bell, Building2, CalendarDays, CheckCircle2, ChevronDown, CircleAlert, Clock3, FileText, LockKeyhole, Mail, MousePointer2, Search, Settings2, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { FinancialResolutionWorkflow } from "./Routine";

const sourceLabels = [
  "Provider recovery report",
  "Amazon settlement records",
  "Inventory movement records",
  "Amazon case history",
  "Payout records",
  "Accounting ledger",
];

type ScenePhase = "inbox" | "mail-click" | "notification-open" | "notification-click" | "workspace" | "detail";

const cursorPositions: Record<ScenePhase, { left: string; top: string }> = {
  inbox: { left: "15%", top: "72%" },
  "mail-click": { left: "83%", top: "6%" },
  "notification-open": { left: "83%", top: "6%" },
  "notification-click": { left: "69%", top: "22%" },
  workspace: { left: "110%", top: "110%" },
  detail: { left: "110%", top: "110%" },
};

function Cursor({ phase, reducedMotion }: { phase: ScenePhase; reducedMotion: boolean }) {
  const position = cursorPositions[phase];

  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ left: position.left, top: position.top, opacity: phase === "detail" ? 0 : 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute z-40"
    >
      <MousePointer2 className="h-7 w-7 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} />
      <AnimatePresence>
        {(phase === "mail-click" || phase === "notification-click") && !reducedMotion ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.4, 1.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute -left-2 -top-2 h-9 w-9 rounded-full border border-[#0B74DE]/55"
          />
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

function Navbar({ badge }: { badge: "4" | "5+" }) {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-[#E1E1E1] bg-white px-5 sm:px-7 lg:px-9">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#18191A] text-[12px] font-semibold text-white">M</div>
        <span className="brand-wordmark text-[17px] text-[#18191A]">Margin</span>
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden h-9 w-[clamp(180px,26vw,330px)] items-center gap-2 rounded-[8px] border border-[#DEDEDE] bg-[#FAFAFA] px-3 sm:flex">
          <Search className="h-4 w-4 text-[#858787]" strokeWidth={1.65} />
          <span className="h-3 w-px bg-[#E6E6E6]" />
        </div>
        <Store className="h-[18px] w-[18px] text-[#5E6061]" strokeWidth={1.7} />
        <div className="relative flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#D8D8D8] bg-white text-[#272829]">
          <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
          <motion.span
            key={badge}
            initial={{ scale: 0.65, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute -right-2 -top-2 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#EF5B5B] px-1 text-[10px] font-semibold text-white"
          >
            {badge}
          </motion.span>
        </div>
      </div>
    </header>
  );
}

function NotificationPanel({ expanded, onExpand, onOpenWorkspace }: { expanded: boolean; onExpand?: () => void; onOpenWorkspace?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-5 top-5 z-30 w-[min(390px,calc(100vw-40px))] overflow-hidden rounded-[8px] border border-[#DEDEDE] bg-white shadow-[0_18px_50px_rgba(15,34,39,0.16)] sm:right-7 lg:right-9"
    >
      <div className="border-b border-[#E7E7E7] px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold tracking-tight text-[#18191A]">Notifications</span>
          <span className="text-[10px] font-medium text-[#8A8D8F]">1 new</span>
        </div>
      </div>
      <div className="p-2">
        <button
          type="button"
          data-demo-target="reported-case"
          onClick={onExpand}
          aria-expanded={expanded}
          className="flex min-h-[54px] w-full items-center gap-3 rounded-[6px] border border-[#E7E7E7] bg-white px-3 text-left transition hover:bg-[#FAFAFA]"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#4B4E50]" />
          <span className="min-w-0 flex-1"><span className="block text-[12px] font-bold leading-5 tracking-tight text-[#242627]">Provider reported a recovery</span><span className="block text-[12px] leading-5 text-[#6F7476]">Financial question · Just now</span></span>
          <ChevronDown className={`h-4 w-4 shrink-0 text-[#6F7476] transition-transform ${expanded ? "rotate-180" : ""}`} strokeWidth={1.7} />
        </button>
        <AnimatePresence initial={false}>{expanded ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden"><div className="px-3 pb-2 pt-3"><p className="text-[12px] leading-5 text-[#4B4E50]">Example Holdings Inc. · Amazon US · Q1 2026 · ASIN B0MARGIN42 — $42,800 recovered, but the cash and ledger path is not yet established.</p><button type="button" onClick={onOpenWorkspace} className="mt-3 text-[12px] font-semibold text-[#0B74DE] transition hover:text-[#095EA9]">Open</button></div></motion.div> : null}</AnimatePresence>
      </div>
    </motion.div>
  );
}

function SceneZeroReadView({ onInvestigate, registerProgress }: { onInvestigate: () => void; registerProgress: (handler: () => void) => void }) {
  const [financialPositionComplete, setFinancialPositionComplete] = useState(false);

  const progressReadView = () => {
    if (financialPositionComplete) {
      onInvestigate();
      return;
    }
    setFinancialPositionComplete(true);
  };

  useEffect(() => {
    registerProgress(progressReadView);
  });

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="min-h-full overflow-y-auto bg-[#FBFBFB]">
      <FinancialResolutionWorkflow sceneZero workspaceNative onComplete={() => setFinancialPositionComplete(true)} />
      {financialPositionComplete ? <div className="flex w-full items-center justify-between gap-4 border-t border-[#E4E8E9] bg-transparent px-5 py-4 font-google-sans sm:px-12 lg:px-24"><p className="max-w-[640px] text-[12px] leading-5 text-[#666869]">The financial position is ready for the evidence-chain review.</p><button type="button" data-demo-target="scene-zero-investigate" onClick={onInvestigate} className="inline-flex shrink-0 items-center gap-2 rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black">Investigate <ArrowRight className="h-3.5 w-3.5" /></button></div> : <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E7E1] bg-white px-5 py-4 font-google-sans sm:px-12 lg:px-24"><p className="max-w-[640px] text-[12px] leading-5 text-[#666869]">Open the case to determine whether the reported recovery reached the payout and ledger.</p></div>}
    </motion.div>
  );
}

export function SceneZeroIntroduction({ onInvestigate, registerProgress }: { onInvestigate: () => void; registerProgress: (handler: () => void) => void }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ScenePhase>(reducedMotion ? "detail" : "notification-open");
  const readViewProgress = useRef<() => void>(() => undefined);

  const advance = () => {
    if (phase === "inbox" || phase === "mail-click") setPhase("notification-open");
    else if (phase === "notification-open" || phase === "notification-click") setPhase("workspace");
    else if (phase === "workspace") setPhase("detail");
    else readViewProgress.current();
  };

  useEffect(() => {
    registerProgress(advance);
  });

  return <main className="relative h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]"><AnimatePresence mode="wait"><>{phase === "detail" ? <SceneZeroReadView key="read" onInvestigate={onInvestigate} registerProgress={(handler) => { readViewProgress.current = handler; }} /> : <motion.div key={phase === "workspace" ? "workspace" : "inbox"} initial={reducedMotion ? false : { opacity: 1 }} exit={{ opacity: 0, scale: 1.012 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="flex h-full min-h-0 flex-col"><InboxView phase={phase} reducedMotion={reducedMotion} embedded sceneZero onOpenCase={() => setPhase("detail")} onExpandNotification={() => setPhase("notification-click")} onOpenWorkspace={() => setPhase("workspace")} /></motion.div>}</></AnimatePresence></main>;
}

function NotificationWorkspace({ phase, onOpenCase, sceneZero = false }: { phase: ScenePhase; onOpenCase: () => void; sceneZero?: boolean }) {
  const caseActive = phase === "notification-open" || phase === "notification-click";
  const [cursorReady, setCursorReady] = useState(false);
  useEffect(() => {
    if (sceneZero || phase !== "notification-open") return;
    const moveTimer = window.setTimeout(() => setCursorReady(true), 520);
    const tapTimer = window.setTimeout(onOpenCase, 1480);
    return () => { window.clearTimeout(moveTimer); window.clearTimeout(tapTimer); };
  }, [onOpenCase, phase, sceneZero]);
  const rows = [
    { title: "Provider reported a recovery", meta: "Financial question · Just now", message: "Example Holdings Inc. · Amazon US · Q1 2026 · ASIN B0MARGIN42 — $42,800 recovered, but the cash and ledger path is not yet established.", read: false, action: true },
    { title: "Amazon case 1842 awaiting owner", meta: "Amazon case history · 18 minutes ago", message: "The provider case remains open in the Example Holdings Inc. Q1 2026 close review.", read: true },
    { title: "Q1 settlement position needs review", meta: "Settlement records · 42 minutes ago", message: "A settlement period still needs to be matched to the payout record for the reported recovery.", read: true },
    { title: "Payout detail missing for one settlement period", meta: "Payout records · Yesterday", message: "One payout detail remains outside the connected Q1 2026 evidence set.", read: true },
  ];

  return <div className="min-h-full overflow-y-auto bg-[#FAFAF7] font-google-sans text-[#111827]">
    <div className="border-b border-[#DCE8EE] bg-[#FAFAF7] px-5 py-7 sm:px-7 lg:px-9 lg:py-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-[11px] font-medium tracking-tight text-[#66737F]">Workspace activity · Example Holdings Inc. / Amazon US</p><h1 className="mt-1.5 text-[30px] font-normal leading-tight tracking-[-0.04em] text-[#182026] sm:text-[36px]">Notifications</h1><p className="mt-2.5 max-w-xl text-[13px] leading-6 text-[#66737F]">Review the Q1 2026 financial question, connected evidence, and actions that need your attention.</p></div>
          <button type="button" className="hidden h-9 items-center gap-2 rounded-md border border-[#DCE8EE] bg-white px-3 text-[12px] font-medium tracking-tight text-[#4D5B66] sm:inline-flex"><Settings2 className="h-3.5 w-3.5" /> Preferences</button>
        </div>
      </div>
    </div>
    <div className="border-b border-[#DCE8EE] bg-white px-5 py-4 sm:px-7 lg:px-9">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-wrap items-center gap-x-5 gap-y-2"><div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#0B74DE]" /><span className="text-[12px] text-[#66737F]">Unread</span><span className="text-[12px] font-semibold text-[#182026]">{caseActive ? "1" : "0"}</span></div><div className="flex items-center gap-2"><Clock3 className="h-3.5 w-3.5 text-[#66737F]" /><span className="text-[12px] text-[#66737F]">Inbox status</span><span className="text-[12px] font-semibold text-[#182026]">Live</span></div><div className="flex items-center gap-3"><button type="button" className="text-[12px] font-medium text-[#0B74DE]">Mark all read</button><span className="h-3 w-px bg-[#DCE8EE]" /><button type="button" className="text-[12px] font-medium text-[#4D5B66]">Refresh</button></div></div><div className="flex flex-wrap items-center gap-2"><div className="flex h-9 min-w-[190px] items-center gap-2 rounded-md border border-[#DCE8EE] bg-[#FAFAF7] px-3 text-[12px] text-[#8A97A2]"><Search className="h-3.5 w-3.5" />Search notifications</div><span className="rounded-md border border-[#DCE8EE] bg-white px-3 py-2 text-[12px] font-medium text-[#4D5B66]">All types</span><span className="rounded-md border border-[#DCE8EE] bg-white px-3 py-2 text-[12px] font-medium text-[#4D5B66]">All time</span></div></div>
    </div>
    <main className="mx-auto max-w-[1180px] px-5 py-6 sm:px-7 lg:px-9 lg:py-7"><h2 className="mb-3 text-[12px] font-medium tracking-tight text-[#66737F]">Today</h2><div className="overflow-hidden rounded-[10px] border border-[#DCE8EE] bg-white shadow-[0_1px_2px_rgba(24,32,38,0.03)]">{rows.map((row) => row.action ? <button key={row.title} type="button" data-demo-target="reported-case" onClick={onOpenCase} className={`group relative flex w-full items-start gap-3 border-b border-[#E7EEF2] bg-white px-4 py-4 text-left transition-colors last:border-0 sm:px-5 ${caseActive ? "hover:bg-[#FAFAFA]" : "hover:bg-[#FAFAFA]"}`}><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4B4E50]" /><div className="min-w-0 flex-1"><p className="text-[13px] font-bold leading-5 tracking-tight text-[#242627]">{row.title}</p><div className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] leading-5 text-[#6F7476]"><span>{row.meta}</span></div><p className="mt-2 max-w-2xl text-[12px] leading-5 text-[#4B4E50]">{row.message}</p></div><span className="inline-flex shrink-0 items-center px-1 py-1.5 text-[12px] font-semibold text-[#0B74DE] sm:px-2">See more</span>{cursorReady ? <motion.span aria-hidden="true" initial={{ opacity: 0, x: 28, y: 12 }} animate={{ opacity: [0, 1, 1, 0], x: [28, 0, 0, 0], y: [12, 0, 0, 0], scale: [0.8, 1, 1, 0.86] }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute right-5 top-1/2 z-10"><MousePointer2 className="h-6 w-6 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} /></motion.span> : null}</button> : <div key={row.title} className="group flex items-start gap-3 border-b border-[#E7EEF2] bg-white px-4 py-4 opacity-60 transition-colors last:border-0 hover:bg-[#FAFAFA] sm:px-5"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B4B5B5]" /><div className="min-w-0 flex-1"><p className="text-[13px] font-semibold leading-5 tracking-tight text-[#4D5356]">{row.title}</p><div className="mt-1 text-[11px] leading-5 text-[#7C8285]">{row.meta}</div><p className="mt-2 max-w-2xl text-[12px] leading-5 text-[#667074]">{row.message}</p></div><span className="hidden shrink-0 rounded-md border border-[#E4E7E8] bg-white px-3 py-1.5 text-[11px] font-medium text-[#667074] sm:inline-flex">View</span></div>)}</div><div className="mt-5 flex items-start gap-3 rounded-[9px] border border-[#DCE8EE] bg-white px-4 py-4 sm:px-5"><Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#66737F]" /><div><p className="text-[12px] font-semibold text-[#182026]">Example Holdings Inc. workspace activity</p><p className="mt-1 text-[12px] leading-5 text-[#66737F]">Margin surfaces the provider report, evidence gaps, and settlement or ledger questions here before a financial position is established.</p></div></div></main>
  </div>;
}

function InboxView({ phase, reducedMotion, embedded, onOpenCase, onExpandNotification, onOpenWorkspace, sceneZero = false }: { phase: ScenePhase; reducedMotion: boolean; embedded: boolean; onOpenCase: () => void; onExpandNotification?: () => void; onOpenWorkspace?: () => void; sceneZero?: boolean }) {
  return (
    <div className="relative min-h-[calc(100vh-68px)] flex-1">
      {(!sceneZero || phase === "workspace") ? <NotificationWorkspace phase={phase} onOpenCase={onOpenCase} sceneZero={sceneZero} /> : <div className="min-h-full flex-1 bg-[#FAFAF7]" />}
      <AnimatePresence>{phase === "notification-open" || phase === "notification-click" ? <NotificationPanel expanded={phase === "notification-click"} onExpand={onExpandNotification} onOpenWorkspace={onOpenWorkspace} /> : null}</AnimatePresence>
      {sceneZero && (phase === "notification-open" || phase === "notification-click") ? <motion.button type="button" data-demo-target="scene-zero-continue" onClick={onOpenCase} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.3 }} className="absolute bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(15,34,39,0.18)] transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18191A]/30 focus-visible:ring-offset-2 sm:bottom-7 sm:right-7">Continue <ArrowRight className="h-3.5 w-3.5" /></motion.button> : null}
    </div>
  );
}

function DetailSlate({ reducedMotion, embedded, title, reportedAmount }: { reducedMotion: boolean; embedded: boolean; title: string; reportedAmount: number }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="flex items-start justify-between gap-5 border-b border-[#E4E4E4] pb-5">
          <div className="flex min-w-0 items-start gap-3">
            <button type="button" aria-label="Back" className="mt-1 rounded-[6px] border border-[#E1E1E1] bg-white p-2 text-[#5E6061]"><ArrowLeft className="h-4 w-4" strokeWidth={1.7} /></button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[20px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[24px]">{title}</h1>
                <span className="rounded-full bg-[#F0F0F0] px-2.5 py-1 text-[10px] text-[#77797A]">Unverified</span>
              </div>
              <p className="mt-2 text-[12px] text-[#77797A]">Provider reports: ${reportedAmount.toLocaleString("en-US")} recovered</p>
              <p className="mt-1 text-[12px] text-[#77797A]">Example Holdings Inc. · Amazon US · Q1 2026 · ASIN B0MARGIN42 · Provider case 1842</p>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-[8px] border border-[#E4E4E4] bg-white px-5 py-4 sm:px-7"><p className="text-[12px] font-semibold text-[#3F4243]">Finance sign-off requested: payout not matched to the ledger</p></div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.8fr)]">
          <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-7">
            <div className="mb-5 flex items-center gap-2 border-b border-[#EEEEEE] pb-4">
              <span className="h-2 w-2 rounded-full bg-[#18191A]" />
              <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Current state</h2>
            </div>
            <div className="border-l border-[#D9D9D9] pl-5">
              <div className="relative pb-6">
                <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-[#18191A] ring-4 ring-white" />
                <p className="text-[15px] font-semibold tracking-tight text-[#222425]">Unverified</p>
              </div>
              <div className="relative pb-6">
                <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-[#B9B9B9] bg-white ring-4 ring-white" />
                <p className="mb-3 text-[13px] font-semibold tracking-tight text-[#222425]">Owner</p>
                <p className="border-b border-[#EEEEEE] py-3 text-right text-[12px] font-medium tracking-tight text-[#222425]">Not established</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-[#B9B9B9] bg-white ring-4 ring-white" />
                <p className="mb-3 text-[13px] font-semibold tracking-tight text-[#222425]">Closure</p>
                <p className="py-3 text-right text-[12px] font-medium tracking-tight text-[#222425]">Not established</p>
              </div>
            </div>
          </section>

          <section className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4">
              <h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Source records</h2>
              <span className="text-[11px] text-[#969797]">6</span>
            </div>
            <div className="space-y-2">
              {sourceLabels.map((label) => (
                <div key={label} className="flex items-center gap-2.5 rounded-[6px] border border-[#E7E7E7] bg-[#FCFCFC] px-3 py-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9C9D9D]" />
                  <span className="text-[11px] leading-4 tracking-tight text-[#4D4F50]">{label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "missing" | "available" }) {
  const styles = { neutral: "bg-[#F0F0F0] text-[#686A6B]", missing: "bg-[#FFF4F1] text-[#B85443]", available: "bg-[#F1F8F3] text-[#4D775B]" };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.02em] ${styles[tone]}`}>{children}</span>;
}

function MetaRow({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) {
  return <div className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] py-3 last:border-0"><div className="flex items-center gap-2 text-[11px] text-[#77797A]"><Icon className="h-3.5 w-3.5 text-[#9A9B9B]" strokeWidth={1.7} />{label}</div><span className="text-right text-[11px] font-semibold tracking-tight text-[#282A2B]">{value}</span></div>;
}

function SourceRecord({ label, available }: { label: string; available: boolean }) {
  return <div className={`flex items-center justify-between gap-3 rounded-[7px] border px-3 py-2.5 ${available ? "border-[#E7E7E7] bg-[#FCFCFC]" : "border-[#F0D8D1] bg-[#FFF9F7]"}`}><div className="flex min-w-0 items-center gap-2.5">{available ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#5E896B]" strokeWidth={1.8} /> : <CircleAlert className="h-3.5 w-3.5 shrink-0 text-[#C66755]" strokeWidth={1.8} />}<span className="truncate text-[11px] tracking-tight text-[#414344]">{label}</span></div><span className={`shrink-0 text-[10px] font-semibold ${available ? "text-[#5E896B]" : "text-[#C66755]"}`}>{available ? "Available" : "Missing"}</span></div>;
}

function IntakeWorkspace({ onOpenCase }: { onOpenCase: () => void }) {
  return <div className="min-h-full overflow-y-auto bg-[#FBFBFB] px-5 py-6 sm:px-8 sm:py-7 lg:px-10"><div className="mx-auto w-full max-w-[1120px]">
    <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#E4E4E4] pb-5"><div className="min-w-0"><div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9A9B9B]"><span>Financial questions</span><span className="text-[#C3C4C4]">/</span><span>Open questions</span></div><div className="flex flex-wrap items-center gap-2.5"><h1 className="text-[19px] font-semibold leading-tight tracking-[-0.03em] text-[#18191A] sm:text-[24px]">Q1 FBA Reimbursement Investigation</h1><StatusPill>Unverified</StatusPill></div><p className="mt-2 text-[12px] text-[#77797A]">Example Holdings Inc. · Amazon US · ASIN B0MARGIN42 · January 1–March 31</p></div><div className="flex items-center gap-2"><button type="button" className="hidden rounded-[7px] border border-[#DEDEDE] bg-white px-3 py-2 text-[11px] font-semibold text-[#525455] sm:inline-flex">Assign owner</button><button type="button" className="rounded-[7px] border border-[#DEDEDE] bg-white px-3 py-2 text-[11px] font-semibold text-[#525455]">Case menu</button></div></div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#DCE8F5] bg-[#F5F9FE] px-4 py-3"><div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-[#0B74DE]" /><span className="text-[12px] font-medium text-[#2B4B68]">Provider reported a recovery</span></div><span className="text-[17px] font-semibold tracking-tight text-[#0B5FAF]">$42,800</span></div>
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(270px,0.8fr)]"><section className="rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:px-7 sm:py-6"><div className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] pb-4"><div><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#25292A]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Financial question</h2></div><p className="mt-2 max-w-[480px] text-[13px] leading-5 text-[#555758]">What happened to the reported reimbursement, and what does the available evidence actually support?</p></div><span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A0A1A1] sm:block">Case 1842</span></div><div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2"><div><p className="text-[10px] uppercase tracking-[0.12em] text-[#9A9B9B]">Reported amount</p><p className="mt-1 text-[20px] font-semibold tracking-tight text-[#18191A]">$42,800</p></div><div><p className="text-[10px] uppercase tracking-[0.12em] text-[#9A9B9B]">Current state</p><p className="mt-2"><StatusPill>Unverified</StatusPill></p></div><div><p className="text-[10px] uppercase tracking-[0.12em] text-[#9A9B9B]">Owner</p><p className="mt-1 text-[12px] font-semibold text-[#454748]">Not established</p></div><div><p className="text-[10px] uppercase tracking-[0.12em] text-[#9A9B9B]">Closure</p><p className="mt-1 text-[12px] font-semibold text-[#454748]">Not established</p></div></div><div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EEEEEE] pt-4"><p className="text-[11px] leading-4 text-[#77797A]">First establish what the reported value means.</p><SceneCursorTarget scene={1} label="Open reported case" targetId="reported-case" completeLabel="Case opened" onCommit={onOpenCase} /></div></section><section className="rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:px-6 sm:py-6"><div className="mb-2 flex items-center gap-2"><Building2 className="h-4 w-4 text-[#25292A]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Case context</h2></div><div className="mt-2"><MetaRow icon={Building2} label="Entity" value="Example Holdings Inc." /><MetaRow icon={Store} label="Marketplace" value="Amazon US" /><MetaRow icon={CalendarDays} label="Period" value="Jan 1–Mar 31" /><MetaRow icon={FileText} label="Account" value="Account A" /><MetaRow icon={FileText} label="ASIN" value="B0MARGIN42" /><MetaRow icon={FileText} label="Provider case" value="1842" /><MetaRow icon={LockKeyhole} label="Review mode" value="Read-only" /></div></section></div>
    <section className="mt-5 rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:px-7 sm:py-6"><div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#EEEEEE] pb-4"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Source records</h2><p className="mt-1 text-[11px] text-[#77797A]">6 expected · 5 available · 1 missing</p></div><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9A9B9B]">Evidence intake</span></div><div className="mt-4 grid gap-2 sm:grid-cols-2"><SourceRecord label="Provider recovery report" available /><SourceRecord label="Amazon settlement records" available /><SourceRecord label="Inventory movement records" available /><SourceRecord label="Amazon case history" available /><SourceRecord label="Payout detail for one settlement period" available={false} /><SourceRecord label="Accounting ledger" available /></div></section>
    <section className="mt-5 mb-3 flex items-start gap-3 rounded-[9px] border border-[#E4E4E4] bg-[#F7F7F7] px-5 py-4 sm:px-6"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#77797A]" strokeWidth={1.7} /><div><h2 className="text-[12px] font-semibold text-[#363839]">Current position</h2><p className="mt-1 max-w-[850px] text-[12px] leading-5 text-[#666869]">The provider has reported $42,800 recovered. Margin has not yet established whether that amount is supported, paid, reconciled, reversed, or still unresolved.</p></div></section>
  </div></div>;
}

function EmbeddedIntakeWorkspace() {
  const flow = useDemoFlow();
  const [opened, setOpened] = useState(false);
  const records = [
    { label: "Provider recovery report", available: true, note: "Reported value received" },
    { label: "Amazon settlement records", available: true, note: "Settlement period connected" },
    { label: "Inventory movement records", available: true, note: "Underlying units identified" },
    { label: "Amazon case history", available: true, note: "Case 1842 located" },
    { label: "Payout records", available: false, note: "One settlement period is still missing" },
    { label: "Accounting ledger", available: true, note: "Ledger trail available for review" },
  ];

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#F7F8F8] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#F7F8F8] px-5 py-7 sm:px-9 lg:px-14 lg:py-9">
        <div className="mx-auto w-full max-w-[1040px]">
          <header className="border-b border-[#DDE2E3] pb-6">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="min-w-0">
                <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">
                  <span>Financial questions</span><span className="text-[#C0C7C9]">/</span><span>Open questions</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[23px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#18191A] sm:text-[31px]">Q1 FBA Reimbursement Investigation</h1>
                  <StatusPill>Unverified</StatusPill>
                </div>
                <p className="mt-3 text-[12px] leading-5 text-[#687276]">Example Holdings Inc. · Amazon US · ASIN B0MARGIN42 · January 1–March 31</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" className="rounded-[7px] border border-[#D7DEDF] bg-white px-3 py-2 text-[11px] font-semibold text-[#4E585C] shadow-[0_1px_1px_rgba(24,32,38,0.03)] sm:inline-flex">Assign owner</button>
                <button type="button" className="rounded-[7px] border border-[#D7DEDF] bg-white px-3 py-2 text-[11px] font-semibold text-[#4E585C] shadow-[0_1px_1px_rgba(24,32,38,0.03)]">Case menu</button>
              </div>
            </div>
          </header>

          {!opened ? (
            <section className="mt-7 rounded-[10px] border border-[#D7E2EA] bg-white px-5 py-6 shadow-[0_5px_18px_rgba(24,32,38,0.04)] sm:px-8 sm:py-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-[600px]"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">Opening question</p><h2 className="mt-2 text-[19px] font-semibold tracking-[-0.025em] text-[#182026]">A reported recovery has reached the close review.</h2><p className="mt-2 text-[13px] leading-6 text-[#687276]">Margin is starting with the provider’s claim. The financial path from approval to payout and ledger treatment has not yet been established.</p></div>
                <div className="shrink-0 border-l-2 border-[#0B74DE] pl-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">Reported position</p><p className="mt-1 text-[30px] font-semibold tracking-[-0.04em] text-[#0B5FAF]">$42,800</p><p className="text-[11px] text-[#687276]">Provider-reported recovery</p></div>
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7ECEE] pt-5"><p className="max-w-[580px] text-[11px] leading-5 text-[#687276]">Open the reported case to see the question, evidence boundary, and first unresolved break.</p><button type="button" data-demo-target="reported-case" onClick={() => setOpened(true)} className="inline-flex items-center gap-2 rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#303233]"><MousePointer2 className="h-3.5 w-3.5" />Open reported case</button></div>
            </section>
          ) : (
            <>
              <section className="mt-7 rounded-[10px] border border-[#D7E2EA] bg-white px-5 py-6 shadow-[0_5px_18px_rgba(24,32,38,0.04)] sm:px-8 sm:py-7">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">Agent intake · first finding</p><h2 className="mt-2 text-[18px] font-semibold tracking-[-0.025em] text-[#182026]">The provider reports recovery. The records must establish what it means.</h2><p className="mt-2 max-w-[650px] text-[12px] leading-5 text-[#687276]">The starting amount is preserved as reported value, not treated as settled cash.</p></div>
                  <div className="border-l-2 border-[#0B74DE] pl-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">Reported position</p><p className="mt-1 text-[30px] font-semibold tracking-[-0.04em] text-[#0B5FAF]">$42,800</p><p className="text-[11px] text-[#687276]">Unverified</p></div>
                </div>
              </section>

              <div className="relative mt-8 pl-7 sm:pl-10">
                <div className="absolute bottom-8 left-[9px] top-2 w-px bg-[#C9D4D8] sm:left-[13px]" />
                <section className="relative pb-8">
                  <span className="absolute -left-[27px] top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#18191A] text-white ring-4 ring-[#F7F8F8]"><CheckCircle2 className="h-3 w-3" /></span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">01 · Question opened</p>
                  <div className="mt-2 rounded-[9px] border border-[#DDE3E5] bg-white px-5 py-5 shadow-[0_3px_12px_rgba(24,32,38,0.03)] sm:px-6"><h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#18191A]">What happened to the reported reimbursement, and what does the available evidence actually support?</h3><div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#E9EDEE] pt-4"><div><p className="text-[10px] uppercase tracking-[0.1em] text-[#9AA3A6]">Current state</p><p className="mt-1 text-[12px] font-semibold text-[#454D50]">Unverified</p></div><div><p className="text-[10px] uppercase tracking-[0.1em] text-[#9AA3A6]">Owner</p><p className="mt-1 text-[12px] font-semibold text-[#454D50]">Not established</p></div><div><p className="text-[10px] uppercase tracking-[0.1em] text-[#9AA3A6]">Closure</p><p className="mt-1 text-[12px] font-semibold text-[#454D50]">Not established</p></div><div><p className="text-[10px] uppercase tracking-[0.1em] text-[#9AA3A6]">Review mode</p><p className="mt-1 text-[12px] font-semibold text-[#454D50]">Read-only</p></div></div></div>
                </section>

                <section className="relative pb-8">
                  <span className="absolute -left-[27px] top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[#9DB4C0] bg-[#F7FBFD] text-[#315F89] ring-4 ring-[#F7F8F8]"><Building2 className="h-3 w-3" /></span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">02 · Case identity established</p>
                  <div className="mt-2 grid gap-0 overflow-hidden rounded-[9px] border border-[#DDE3E5] bg-white sm:grid-cols-2"><MetaRow icon={Building2} label="Entity" value="Example Holdings Inc." /><MetaRow icon={Store} label="Marketplace" value="Amazon US" /><MetaRow icon={CalendarDays} label="Period" value="January 1–March 31" /><MetaRow icon={FileText} label="Seller account" value="Account A" /><MetaRow icon={FileText} label="ASIN" value="B0MARGIN42" /><MetaRow icon={FileText} label="Provider case" value="1842" /><MetaRow icon={FileText} label="Question type" value="Reimbursement position" /><MetaRow icon={LockKeyhole} label="Review mode" value="Read-only" /></div>
                </section>

                <section className="relative pb-8">
                  <span className="absolute -left-[27px] top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[#9DB4C0] bg-[#F7FBFD] text-[#315F89] ring-4 ring-[#F7F8F8]"><FileText className="h-3 w-3" /></span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C969A]">03 · Evidence chain tested</p>
                  <div className="mt-2 rounded-[9px] border border-[#DDE3E5] bg-white px-5 py-5 sm:px-6"><div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E9EDEE] pb-4"><div><h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#18191A]">Source records</h3><p className="mt-1 text-[11px] text-[#687276]">6 expected · 5 available · 1 missing</p></div><span className="rounded-full bg-[#FFF3EF] px-2.5 py-1 text-[10px] font-semibold text-[#B85443]">Payout path incomplete</span></div><div className="mt-5 space-y-3">{records.map((record, index) => <div key={record.label} className="flex items-start gap-3"><div className="flex w-5 shrink-0 justify-center pt-1.5"><span className={`h-2.5 w-2.5 rounded-full ${record.available ? "bg-[#5E896B]" : "border-2 border-[#C66755] bg-white"}`} /></div><div className={`min-w-0 flex-1 border-b pb-3 ${record.available ? "border-[#EEF1F2]" : "border-[#F0D8D1]"}`}><div className="flex flex-wrap items-center justify-between gap-2"><p className={`text-[12px] font-semibold ${record.available ? "text-[#343B3E]" : "text-[#B85443]"}`}>{record.label}</p><span className={`text-[10px] font-semibold ${record.available ? "text-[#5E896B]" : "text-[#C66755]"}`}>{record.available ? "Available" : "Missing"}</span></div><p className="mt-1 text-[11px] leading-4 text-[#7A8589]">{record.note}</p></div></div>)}</div></div>
                </section>

                <section className="relative">
                  <span className="absolute -left-[27px] top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full border-2 border-[#C66755] bg-[#FFF8F5] text-[#C66755] ring-4 ring-[#F7F8F8]"><CircleAlert className="h-3 w-3" /></span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B85443]">04 · Current boundary</p>
                  <div className="mt-2 rounded-[9px] border border-[#E7D7D1] bg-[#FFFDFC] px-5 py-5 sm:px-6"><p className="text-[13px] font-semibold tracking-[-0.01em] text-[#343B3E]">The reported amount cannot yet be treated as paid, reconciled, reversed, or unresolved.</p><p className="mt-2 text-[12px] leading-5 text-[#687276]">The missing payout detail is the first break in the evidence chain. Margin will define the review boundary before expanding the investigation.</p><div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0E4DF] pt-4"><p className="text-[11px] leading-4 text-[#7A8589]">Next action: establish the records and period that can be examined.</p><SceneCursorTarget scene={1} label="Open review boundary" targetId="review-boundary" completeLabel="Review boundary opened" /></div></div>
                </section>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneOne({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [phase, setPhase] = useState<ScenePhase>(reducedMotion && !embedded ? "detail" : "inbox");

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) {
      setPhase("detail");
      return;
    }

    const timeline: Array<[number, ScenePhase]> = [
      [850, "mail-click"],
      [2450, "notification-open"],
      [3350, "notification-click"],
      [4450, "detail"],
    ];
    const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const isDetail = phase === "detail";
  const badge = phase === "inbox" ? "4" : "5+";

  if (embedded) return <EmbeddedIntakeWorkspace />;

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar badge={badge} />}
        {!embedded && <SceneFlowControls current={1} />}
        <Cursor phase={phase} reducedMotion={reducedMotion} />
        <AnimatePresence mode="wait">
          {isDetail ? (
            <motion.div key="detail" className="flex min-h-0 flex-1 flex-col">
              <DetailSlate
                reducedMotion={reducedMotion}
                embedded={embedded}
                title="Recovery requires investigation"
                reportedAmount={flow.caseFile.reportedAmount}
              />
            </motion.div>
          ) : (
            <motion.div key="inbox" initial={reducedMotion ? false : { opacity: 1 }} exit={{ opacity: 0, scale: 1.012 }} transition={{ duration: reducedMotion ? 0 : 0.45 }} className="flex min-h-0 flex-1 flex-col">
              <InboxView phase={phase} reducedMotion={reducedMotion} embedded={embedded} onOpenCase={() => setPhase("detail")} />
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
