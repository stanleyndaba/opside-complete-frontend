import { Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const sourceLabels = [
  "Provider recovery report",
  "Amazon settlement records",
  "Inventory movement records",
  "Amazon case history",
  "Payout records",
  "Accounting ledger",
];

type ScenePhase = "inbox" | "mail-click" | "notification-open" | "notification-click" | "detail";

const cursorPositions: Record<ScenePhase, { left: string; top: string }> = {
  inbox: { left: "15%", top: "72%" },
  "mail-click": { left: "83%", top: "14%" },
  "notification-open": { left: "83%", top: "14%" },
  "notification-click": { left: "69%", top: "38%" },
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
      <MousePointer2 className="h-7 w-7 fill-[#182026] stroke-white drop-shadow-[0_2px_4px_rgba(24,32,38,0.3)]" strokeWidth={1.25} />
      <AnimatePresence>
        {(phase === "mail-click" || phase === "notification-click") && !reducedMotion ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.4, 1.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute -left-2 -top-2 h-9 w-9 rounded-full border border-[#0B74DE]/60"
          />
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

function Navbar({ badge }: { badge: "4" | "5+" }) {
  return (
    <header className="relative z-20 flex h-[70px] items-center justify-between border-b border-[#DCE4E8] bg-white/80 px-5 backdrop-blur-sm sm:px-8 lg:px-12">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#182026] text-[12px] font-semibold text-white">M</div>
        <span className="brand-wordmark text-[17px] text-[#182026]">Margin</span>
      </div>
      <div className="flex items-center gap-4 sm:gap-7">
        <div className="hidden h-9 w-[clamp(160px,24vw,300px)] items-center gap-2 rounded-[3px] border border-[#DCE4E8] bg-[#FAFBFB] px-3 sm:flex">
          <Search className="h-4 w-4 text-[#8D9AA1]" strokeWidth={1.6} />
          <span className="h-3 w-px bg-[#DCE4E8]" />
        </div>
        <Store className="h-[18px] w-[18px] text-[#62727B]" strokeWidth={1.65} />
        <div className="relative flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#B8CAD4] bg-[#F7FAFB] text-[#182026]">
          <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
          <motion.span
            key={badge}
            initial={{ scale: 0.65, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute -right-2 -top-2 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#0B74DE] px-1 text-[10px] font-semibold text-white"
          >
            {badge}
          </motion.span>
        </div>
      </div>
    </header>
  );
}

function NotificationPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-5 top-[82px] z-30 w-[min(380px,calc(100vw-40px))] overflow-hidden rounded-[4px] border border-[#D4E0E5] bg-white shadow-[0_18px_50px_rgba(37,58,71,0.14)] sm:right-8 lg:right-12"
    >
      <div className="border-b border-[#E4EAED] px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium text-[#26343D]">Notifications</span>
          <span className="text-[10px] text-[#9AA7AF]">5 new</span>
        </div>
      </div>
      <div className="space-y-1 p-2">
        <div className="flex h-12 items-center gap-3 rounded-[3px] px-3 opacity-45">
          <span className="h-2 w-2 rounded-full bg-[#AEBBC2]" />
          <span className="h-2 w-28 rounded-full bg-[#E1E7EA]" />
        </div>
        <div className="flex h-12 items-center gap-3 rounded-[3px] px-3 opacity-45">
          <span className="h-2 w-2 rounded-full bg-[#AEBBC2]" />
          <span className="h-2 w-36 rounded-full bg-[#E1E7EA]" />
        </div>
        <motion.div
          animate={{ backgroundColor: ["#FFFFFF", "#EEF5FF", "#FFFFFF"] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.45 }}
          className="flex min-h-[62px] items-center gap-3 rounded-[3px] border border-[#D6E5F4] px-3"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#0B74DE]" />
          <p className="text-[12px] leading-5 text-[#26343D]">Provider reported a recovery $42,443</p>
        </motion.div>
        <div className="flex h-12 items-center gap-3 rounded-[3px] px-3 opacity-45">
          <span className="h-2 w-2 rounded-full bg-[#AEBBC2]" />
          <span className="h-2 w-24 rounded-full bg-[#E1E7EA]" />
        </div>
      </div>
    </motion.div>
  );
}

function DetailSlate({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <article className="overflow-hidden rounded-[4px] border border-[#C8D7DF] bg-white shadow-[0_18px_50px_rgba(37,58,71,0.08)]">
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <h1 className="text-[clamp(1.5rem,3vw,2.35rem)] font-medium leading-tight tracking-tight text-[#182026]">FBA inventory reimbursement — Q1</h1>
            <div className="mt-7 border-y border-[#E5EAED] py-5">
              <p className="text-[12px] text-[#98A5AC]">Provider reports: $42,800 recovered</p>
            </div>
            <dl className="mt-6 space-y-4 text-[13px]">
              <div className="flex items-center justify-between gap-4"><dt className="text-[#829099]">Current state</dt><dd className="font-medium text-[#46545D]">Unverified</dd></div>
              <div className="flex items-center justify-between gap-4"><dt className="text-[#829099]">Owner</dt><dd className="font-medium text-[#46545D]">Not established</dd></div>
              <div className="flex items-center justify-between gap-4"><dt className="text-[#829099]">Closure</dt><dd className="font-medium text-[#46545D]">Not established</dd></div>
            </dl>
          </div>
        </article>
        <div className="grid content-start gap-2.5 sm:grid-cols-2">
          {sourceLabels.map((label) => (
            <div key={label} className="rounded-[3px] border border-[#D8E3EA] bg-white/80 px-4 py-4 text-[12px] text-[#26343D] shadow-[0_8px_24px_rgba(42,61,73,0.04)]">
              {label}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default function DemoSceneOne() {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ScenePhase>(reducedMotion ? "detail" : "inbox");

  useEffect(() => {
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
  }, [reducedMotion]);

  const isDetail = phase === "detail";
  const badge = phase === "inbox" ? "4" : "5+";

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAF7] text-[#182026]">
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col">
        <AnimatePresence mode="wait">
          {!isDetail ? (
            <motion.div
              key="inbox"
              initial={reducedMotion ? false : { opacity: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="flex min-h-screen flex-1 flex-col"
            >
              <Navbar badge={badge} />
              <div className="relative flex flex-1 items-center justify-center">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(11,116,222,0.055),transparent_31%),radial-gradient(circle_at_18%_78%,rgba(148,163,184,0.07),transparent_30%)]" />
                <Cursor phase={phase} reducedMotion={reducedMotion} />
                <AnimatePresence>{phase === "notification-open" || phase === "notification-click" ? <NotificationPanel /> : null}</AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div key="detail" className="flex min-h-screen flex-1 flex-col">
              <DetailSlate reducedMotion={reducedMotion} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
