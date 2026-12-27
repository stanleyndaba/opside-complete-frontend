import { ArrowLeft, ArrowRight, Bell, Building2, CalendarDays, CheckCircle2, ChevronDown, Download, CircleAlert, Clock3, FileText, LockKeyhole, Mail, Search, Settings2, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DEMO_AUTO_PLAYBACK_ENABLED, SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { YouCursor as MousePointer2 } from "@/components/demo/YouCursor";
import { ProofRequiredVisual } from "@/components/landing/ProofRequiredVisual";

const sourceLabels = [
  "Provider recovery report",
  "Amazon settlement records",
  "Inventory movement records",
  "Amazon case history",
  "Payout records",
  "Accounting ledger",
];

const recoveryServiceName = "Alderwick Partners";

type ScenePhase = "inbox" | "mail-click" | "notification-open" | "notification-focus" | "notification-expand" | "notification-click" | "notification-expanded" | "notification-review-focus" | "notification-open-click" | "workspace-focus" | "workspace-hold" | "workspace-retract" | "workspace-see-more-focus" | "workspace-click" | "detail";

const cursorPositions: Record<ScenePhase, { left: string; top: string }> = {
  inbox: { left: "15%", top: "72%" },
  "mail-click": { left: "83%", top: "6%" },
  "notification-open": { left: "83%", top: "6%" },
  "notification-focus": { left: "58%", top: "42%" },
  "notification-expand": { left: "83%", top: "6%" },
  "notification-expanded": { left: "70%", top: "22%" },
  "notification-click": { left: "58%", top: "42%" },
  "notification-review-focus": { left: "58%", top: "58%" },
  "notification-open-click": { left: "58%", top: "58%" },
  "workspace-focus": { left: "110%", top: "110%" },
  "workspace-hold": { left: "110%", top: "110%" },
  "workspace-retract": { left: "110%", top: "110%" },
  "workspace-see-more-focus": { left: "6%", top: "43%" },
  "workspace-click": { left: "6%", top: "43%" },
  detail: { left: "110%", top: "110%" },
};

function Cursor({ phase, reducedMotion }: { phase: ScenePhase; reducedMotion: boolean }) {
  const position = cursorPositions[phase];

  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ left: position.left, top: position.top, opacity: 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute z-40"
    >
      <MousePointer2 className="h-7 w-7 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} />
      <AnimatePresence>
        {(phase === "mail-click" || phase === "notification-expand" || phase === "notification-click" || phase === "notification-open-click" || phase === "workspace-click" || phase === "detail") && !reducedMotion ? (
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

function NotificationPanel({ phase, expanded, onExpand, onOpenWorkspace }: { phase: ScenePhase; expanded: boolean; onExpand?: () => void; onOpenWorkspace?: () => void }) {
  const inspectionZoom = phase === "notification-focus" || phase === "notification-click";
  const reviewZoom = phase === "notification-review-focus" || phase === "notification-open-click";
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: inspectionZoom ? 280 : reviewZoom ? -90 : 0, x: inspectionZoom || reviewZoom ? -400 : 0, scale: inspectionZoom ? 3 : reviewZoom ? 2.45 : 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-5 top-5 z-30 w-[min(520px,calc(100vw-32px))] overflow-hidden rounded-[8px] border border-[#DEDEDE] bg-white shadow-[0_18px_50px_rgba(15,34,39,0.16)] sm:right-7 lg:right-9"
      style={{ transformOrigin: inspectionZoom ? "86% 18%" : reviewZoom ? "76% 80%" : "50% 50%" }}
    >
      <div className="border-b border-[#E7E7E7] px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold tracking-tight text-[#18191A]">Notifications</span>
          <span className="inline-flex items-center rounded-full bg-[#F04444] px-2 py-0.5 text-[10px] font-semibold leading-4 text-white shadow-sm">1 new</span>
        </div>
      </div>
      <div className="p-2">
        <button
          type="button"
          data-demo-target="notification-chevron"
          onClick={onExpand}
          aria-expanded={expanded}
          className="flex min-h-[54px] w-full items-center gap-3 rounded-[6px] border border-[#E7E7E7] bg-white px-3 text-left transition hover:bg-[#FAFAFA]"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#4B4E50]" />
          <span className="min-w-0 flex-1"><span className="block text-[12px] font-bold leading-5 tracking-tight text-[#242627]">{recoveryServiceName} reports $42,800 recovered</span><span className="block text-[12px] leading-5 text-[#6F7476]">Recovery update · Last 3 days</span></span>
          <ChevronDown className={`h-4 w-4 shrink-0 text-[#6F7476] transition-transform ${expanded ? "rotate-180" : ""}`} strokeWidth={1.7} />
        </button>
        <AnimatePresence initial={false}>{expanded ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden"><div className="px-3 pb-2 pt-3"><p className="text-[12px] leading-5 text-[#4B4E50]"><span className="font-semibold text-[#242627]">{recoveryServiceName}</span> reports a $42,800 recovery for Avenrow Commerce Group over the last 3 days. Margin still needs to establish whether Amazon paid it, where it settled, and how it should be treated in the ledger.</p><div className="mt-3 border-t border-[#EEEEEE] pt-2.5"><p className="text-[10px] font-semibold tracking-tight text-[#8A8D8F]">Questions for this engagement</p><ul className="mt-1.5 space-y-1 text-[11px] leading-4 text-[#667074]"><li>Was the payout issued and matched to the settlement?</li><li>Did the cash reach the account and ledger?</li><li>Are reversals or offsets still open?</li></ul></div><button type="button" data-demo-target="notification-open" onClick={onOpenWorkspace} className="mt-3 text-[12px] font-semibold text-[#0B74DE] transition hover:text-[#095EA9]">Open unresolved question</button></div></motion.div> : null}</AnimatePresence>
      </div>
    </motion.div>
  );
}

function SceneZeroReadView({ onInvestigate, onGetInvestigationBasis, skipAutoSequence, registerProgress }: { onInvestigate: () => void; onGetInvestigationBasis: () => void; skipAutoSequence?: boolean; registerProgress: (handler: () => void) => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [openEvidenceIndex, setOpenEvidenceIndex] = useState<number | null>(null);
  const transitionTimer = useRef<number | null>(null);
  const autoSequenceCancelledRef = useRef(false);
  const autoEvidenceOpeningRef = useRef(false);
  const autoEvidencePanelRef = useRef(false);
  const proofReviewCompleteRef = useRef(false);
  const markProofReviewComplete = useRef<() => void>(() => { proofReviewCompleteRef.current = true; });
  const zoomPaddingRef = useRef(0);
  const [ctaCursor, setCtaCursor] = useState<{ left: number; top: number } | null>(null);
  const [evidenceFocusOrigin, setEvidenceFocusOrigin] = useState("0px 0px");
  const [zoomScrollPadding, setZoomScrollPadding] = useState(0);
  const [camera, setCamera] = useState<"normal" | "heading" | "evidence-button" | "evidence-panel" | "zoom-out">("normal");
  const progressReadView = () => onInvestigate();

  useEffect(() => {
    registerProgress(progressReadView);
  });

  const openInvestigationBasis = () => {
    if (transitionTimer.current !== null) return;
    setCtaCursor(null);
    setCamera("zoom-out");
    transitionTimer.current = window.setTimeout(() => {
      transitionTimer.current = null;
      onGetInvestigationBasis();
    }, 700);
  };
  const openRequiredEvidence = (index: number) => {
    const automatedOpen = autoEvidenceOpeningRef.current;
    autoEvidenceOpeningRef.current = false;
    if (!automatedOpen) {
      autoSequenceCancelledRef.current = true;
      autoEvidencePanelRef.current = false;
    }
    setCamera(automatedOpen ? "zoom-out" : "normal");
    setZoomScrollPadding(0);
    zoomPaddingRef.current = 0;
    setCtaCursor(null);
    setOpenEvidenceIndex((current) => current === index ? null : index);
  };

  useEffect(() => {
    if (openEvidenceIndex === null) return;
    if (autoEvidencePanelRef.current) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(`required-evidence-${openEvidenceIndex}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [openEvidenceIndex]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  useEffect(() => {
    if (skipAutoSequence) return;
    autoSequenceCancelledRef.current = false;
    autoEvidencePanelRef.current = false;
    const viewport = viewportRef.current;
    if (!viewport) return;
    let cancelled = false;
    const shouldStop = () => cancelled || autoSequenceCancelledRef.current;
    const scrollViewportTo = (top: number, duration = 1400) => new Promise<void>((resolve) => {
      const start = viewport.scrollTop;
      const target = Math.max(0, Math.min(top, viewport.scrollHeight - viewport.clientHeight));
      const distance = target - start;
      const started = performance.now();
      const tick = (now: number) => {
        if (shouldStop()) { resolve(); return; }
        const progress = Math.min(1, (now - started) / duration);
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        viewport.scrollTop = start + distance * eased;
        if (progress < 1) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    const wait = (duration: number) => new Promise<void>((resolve) => window.setTimeout(resolve, duration));
    const run = async () => {
      await wait(1000);
      if (shouldStop()) return;
      const headingZoomContent = contentRef.current;
      const headingElement = headingZoomContent?.querySelector<HTMLElement>('[data-demo-target="unresolved-question-heading"]');
      if (headingZoomContent && headingElement) {
        const headingRect = headingElement.getBoundingClientRect();
        const contentRect = headingZoomContent.getBoundingClientRect();
        setEvidenceFocusOrigin(`${headingRect.left - contentRect.left}px ${headingRect.top - contentRect.top}px`);
      }
      if (headingZoomContent) {
        zoomPaddingRef.current = headingZoomContent.scrollHeight * 0.65;
        setZoomScrollPadding(zoomPaddingRef.current);
      }
      setCamera("heading");
      await wait(720);
      if (shouldStop()) return;
      await wait(1500);
      if (shouldStop()) return;
      const headingBottom = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      const headingDistance = Math.abs(headingBottom - viewport.scrollTop);
      await scrollViewportTo(headingBottom, Math.max(4500, headingDistance / 180 * 1000));
      if (shouldStop()) return;
      setCamera("zoom-out");
      setZoomScrollPadding(0);
      zoomPaddingRef.current = 0;
      await wait(380);
      if (shouldStop()) return;
      await wait(1500);
      if (shouldStop()) return;
      const content = contentRef.current;
      const reviewButton = content?.querySelector<HTMLButtonElement>('[data-demo-target="review-required-evidence"]');
      if (!content || !reviewButton) return;
      const initialButtonRect = reviewButton.getBoundingClientRect();
      const initialViewportRect = viewport.getBoundingClientRect();
      const reviewButtonTop = viewport.scrollTop + initialButtonRect.top - initialViewportRect.top - viewport.clientHeight * 0.52;
      const returnDistance = Math.abs(reviewButtonTop - viewport.scrollTop);
      await scrollViewportTo(reviewButtonTop, Math.max(1800, returnDistance / 220 * 1000));
      if (shouldStop()) return;
      const buttonRect = reviewButton.getBoundingClientRect();
      const contentRect = content.getBoundingClientRect();
      setEvidenceFocusOrigin(`${buttonRect.left + buttonRect.width / 2 - contentRect.left}px ${buttonRect.top + buttonRect.height / 2 - contentRect.top}px`);
      setCamera("evidence-button");
      await wait(760);
      if (shouldStop()) return;
      const focusedButtonRect = reviewButton.getBoundingClientRect();
      const focusedViewportRect = viewport.getBoundingClientRect();
      setCtaCursor({ left: focusedButtonRect.left - focusedViewportRect.left + viewport.scrollLeft + focusedButtonRect.width * 0.5, top: focusedButtonRect.top - focusedViewportRect.top + viewport.scrollTop + focusedButtonRect.height * 0.55 });
      await wait(500);
      if (shouldStop()) return;
      proofReviewCompleteRef.current = false;
      autoEvidencePanelRef.current = true;
      autoEvidenceOpeningRef.current = true;
      reviewButton.click();
      await wait(420);
      if (shouldStop()) return;
      const evidencePanel = document.getElementById("required-evidence-0");
      if (!evidencePanel) { autoEvidencePanelRef.current = false; return; }
      const panelRect = evidencePanel.getBoundingClientRect();
      const panelTop = viewport.scrollTop + panelRect.top - viewport.getBoundingClientRect().top - 12;
      await scrollViewportTo(panelTop, 900);
      if (shouldStop()) return;
      const focusedPanelRect = evidencePanel.getBoundingClientRect();
      const panelContentRect = content.getBoundingClientRect();
      setEvidenceFocusOrigin(`${focusedPanelRect.left - panelContentRect.left}px ${focusedPanelRect.top - panelContentRect.top}px`);
      zoomPaddingRef.current = content.scrollHeight * 0.65;
      setZoomScrollPadding(zoomPaddingRef.current);
      setCamera("evidence-panel");
      await wait(720);
      if (shouldStop()) return;
      let previousFrame = performance.now();
      while (!shouldStop() && !proofReviewCompleteRef.current) {
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
        const now = performance.now();
        const maxScroll = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
        viewport.scrollTop = Math.min(maxScroll, viewport.scrollTop + Math.max(0, now - previousFrame) * 0.18);
        previousFrame = now;
      }
      if (shouldStop()) return;
      const unscaledContentHeight = Math.max(0, content.scrollHeight - zoomPaddingRef.current);
      zoomPaddingRef.current = unscaledContentHeight * 0.5;
      setZoomScrollPadding(zoomPaddingRef.current);
      await wait(80);
      const finalBottom = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      const finalDistance = Math.abs(finalBottom - viewport.scrollTop);
      await scrollViewportTo(finalBottom, Math.max(1400, finalDistance / 180 * 1000));
      autoEvidencePanelRef.current = false;
    };
    void run();
    return () => { cancelled = true; };
  }, [skipAutoSequence]);

  const components = [
    {
      title: "Provider claim",
      scope: "Alderwick Partners · Case 1842 · ASIN B0MARGIN42",
      status: "Reported",
      detail: "The provider reports $42,800 recovered. The underlying Amazon reimbursement IDs and item-level support are not in evidence.",
      evidenceRequired: "Provider event-level export with Amazon reimbursement IDs and item-level amounts.",
      tone: "bg-[#F5F7F8] text-[#59666D]",
    },
    {
      title: "Amazon reimbursement & settlement",
      scope: "Seller Central · Q1 2026",
      status: "Unmatched",
      detail: "$31,400 is paid and reconciled; $4,200 remains unverified against settlement batch for Case 1842.",
      evidenceRequired: "Match each reimbursement ID to a settlement batch, amount, and settlement period.",
      tone: "bg-[#FFF7ED] text-[#A45A16]",
    },
    {
      title: "Payout & bank receipt",
      scope: "Amazon payout · Bank account",
      status: "Unverified",
      detail: "For remaining $4,200, payout-to-bank match is unconfirmed; $31,400 is already reconciled.",
      evidenceRequired: "Payout reference, value date, bank transaction, and provider fee calculation.",
      tone: "bg-[#FFF7ED] text-[#A45A16]",
    },
    {
      title: "Ledger & close treatment",
      scope: "ERP clearing · Q1 2026",
      status: "Unestablished",
      detail: "For $4,200, GL account, posting, and recognition period remain unverified this quarter.",
      evidenceRequired: "Ledger posting reference and account-period tie-out to the verified proceeds.",
      tone: "bg-[#FFF7ED] text-[#A45A16]",
    },
    {
      title: "Reversals & offsets",
      scope: "Post-event review · Q1 2026 close",
      status: "Open",
      detail: "Later inventory adjustments, clawbacks, or cross-period offsets could change the close position.",
      evidenceRequired: "Review post-payout activity through a defined cutoff and link any adjustment evidence.",
      tone: "bg-[#FFF1F0] text-[#B34A43]",
    },
  ];

  return <div ref={viewportRef} className="relative h-full min-h-0 overflow-x-hidden overflow-y-auto bg-white">
    <motion.div ref={contentRef} initial={{ opacity: 0, y: 14, scale: 1 }} animate={{ opacity: 1, y: 0, scale: camera === "heading" ? 1.65 : camera === "evidence-button" ? 2.2 : camera === "evidence-panel" ? 1.5 : 1 }} style={{ transformOrigin: camera === "heading" || camera === "evidence-button" || camera === "evidence-panel" || camera === "zoom-out" ? evidenceFocusOrigin : "50% 50%", paddingBottom: zoomScrollPadding }} transition={{ duration: camera === "zoom-out" ? 0.32 : camera === "normal" ? 0.55 : 0.7, ease: [0.22, 1, 0.36, 1] }} className="min-h-full bg-white px-4 py-4 font-google-sans text-[#182026] sm:px-6 sm:py-6 lg:px-10 lg:py-8">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="bg-white">
        <div className="px-4 py-4 sm:px-7 sm:py-6 lg:px-10 lg:py-8">
          <div className="-mx-4 border-b border-[#E2E6E8] bg-white px-4 pb-5 pt-2 sm:-mx-7 sm:px-7 lg:-mx-10 lg:px-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 data-demo-target="unresolved-question-heading" className="max-w-[860px] text-[28px] font-semibold leading-tight tracking-[-0.035em] text-[#18191A] sm:text-[40px]">Unresolved Financial Matter</h1>
                <p className="mt-3 max-w-[860px] text-[13px] leading-6 text-[#667074]">{recoveryServiceName} logged a $42,800 recovery result 3 days ago. $31,400 is paid and reconciled; $6,300 remains open within the baseline; $5,100 is reversed, offset, or closed with rationale for this case.</p>
              </div>
              <button type="button" data-demo-target="get-investigation-basis" onClick={openInvestigationBasis} className="inline-flex shrink-0 items-center gap-2 rounded-[7px] bg-[#F0F0F0] px-4 py-2.5 text-[12px] font-semibold text-[#18191A] transition hover:bg-[#E5E5E5]">Get investigation basis</button>
            </div>
          </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#E5ECEF] pb-4 text-[12px] text-[#69757B]"><span>{recoveryServiceName}</span><span className="text-[#B4BABD]">·</span><span>Logged 3 days ago</span><span className="text-[#B4BABD]">·</span><span>Avenrow Commerce Group · Amazon US · Q1 2026</span></div>

      <section aria-label="Close decision summary" className="mt-5 border-y border-[#DCE4E7] bg-white py-5 sm:py-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#68757C]">Current Q1 disposition</p><h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#252A2C] sm:text-[20px]">Position classified by evidence</h2><p className="mt-1 max-w-3xl text-[12px] leading-5 text-[#667074]">The $31,400 reconciles; $6,300 remains open within baseline; $5,100 reversed/offset or closed with rationale.</p></div>
          <span data-demo-target="scene-zero-position" className="rounded-full bg-[#FFF1F0] px-2.5 py-1 text-[10px] font-semibold text-[#B34A43]">Position classified</span>
        </div>
        <div className="mt-4 overflow-hidden border-y border-[#DCE4E7]">
          <table aria-label="Q1 close position schedule" className="w-full border-collapse text-left text-[12px]">
            <thead><tr className="border-b border-[#DCE4E7] text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7A858A]"><th scope="col" className="py-2 pr-4 font-semibold">Position</th><th scope="col" className="w-[120px] py-2 text-right font-semibold">Amount</th></tr></thead>
            <tbody>
              <tr className="border-b border-[#E7ECEE]"><th scope="row" className="py-2.5 pr-4 text-left font-medium text-[#566268]">Provider-reported</th><td className="py-2.5 text-right font-semibold tabular-nums text-[#252A2C]">$42,800</td></tr>
              <tr className="border-b border-[#E7ECEE] bg-[#F8FAFB]"><th scope="row" className="py-2.5 pr-4 text-left font-semibold text-[#252A2C]">Paid and reconciled</th><td className="py-2.5 text-right font-semibold tabular-nums text-[#B34A43]">$31,400</td></tr>
              <tr><th scope="row" className="py-2.5 pr-4 text-left font-medium text-[#566268]">Open within the $42,800 baseline</th><td className="py-2.5 text-right font-semibold tabular-nums text-[#252A2C]">$6,300</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Source-to-ledger evidence trail" className="mt-6 overflow-hidden border-y border-[#E1E7E9] bg-white">
        <div className="border-b border-[#E7ECEE] px-4 py-4 sm:px-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#68757C]">Reconciliation workpaper</p>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-[17px] font-semibold tracking-tight text-[#252A2C]">Source-to-ledger evidence trail</h2><p className="mt-1 text-[12px] leading-5 text-[#7A858A]">What is established, where the chain breaks, and the proof required to clear each stage.</p></div><span className="text-[10px] font-medium text-[#7A858A]">Case 1842 · ASIN B0MARGIN42</span></div>
        </div>
        <div className="divide-y divide-[#E7ECEE]">
          {components.map((item, index) => <article key={item.title} className="grid gap-3 px-4 py-4 sm:px-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1"><div><h3 className="text-[13px] font-semibold tracking-tight text-[#252A2C]">{item.title}</h3><p className="mt-0.5 text-[10px] text-[#7A858A]">{item.scope}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.tone}`}>{item.status}</span></div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#879398]">Current finding</p><p className="mt-1 text-[11px] leading-5 text-[#566268]">{item.detail}</p></div>
                <div className="rounded-[6px] bg-[#F7F9FA] px-3 py-2"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#68757C]">Evidence required</p><p className="mt-1 text-[11px] leading-5 text-[#566268]">{item.evidenceRequired}</p><button type="button" data-demo-target={index === 0 ? "review-required-evidence" : undefined} aria-expanded={openEvidenceIndex === index} aria-controls={`required-evidence-${index}`} onClick={() => openRequiredEvidence(index)} className="mt-3 inline-block cursor-pointer border-0 bg-transparent p-0 text-[11px] font-semibold text-[#0B74DE] no-underline transition hover:text-[#095EA9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74DE]/40 focus-visible:ring-offset-2">Review required evidence</button></div>
              </div>
              <AnimatePresence initial={false}>{openEvidenceIndex === index ? <motion.div id={`required-evidence-${index}`} key={`required-evidence-${item.title}`} initial={{ height: 0, opacity: 0, y: 8 }} animate={{ height: "auto", opacity: 1, y: 0 }} exit={{ height: 0, opacity: 0, y: 8 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }} className="mt-4 overflow-hidden rounded-[8px] border border-[#D7E4EA] bg-white"><ProofRequiredVisual onComplete={markProofReviewComplete.current} /></motion.div> : null}</AnimatePresence>
            </div>
          </article>)}
        </div>
      </section>

      <section aria-label="Control decision and next evidence request" className="mt-5 border-y border-[#DCE4E7] bg-white">
        <table className="w-full table-fixed border-collapse text-left text-[11px]" aria-label="Close control and evidence action register">
          <thead><tr className="border-b border-[#DCE4E7] text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7A858A]"><th scope="col" className="w-[34%] py-2 pr-3 font-semibold sm:pr-5">Item</th><th scope="col" className="py-2 font-semibold">Details</th></tr></thead>
          <tbody>
            <tr className="border-b border-[#E7ECEE]"><th scope="row" className="py-3 pr-3 text-left align-top font-semibold text-[#68757C] sm:pr-5">Control decision</th><td className="py-3 align-top"><p className="font-semibold leading-5 text-[#252A2C]">Treat $31,400 as reconciled; keep $6,300 open within baseline</p><p className="mt-1 leading-5 text-[#667074]">Keep $31,400 supported; $6,300 open within $42,800 baseline; $5,100 reversed, offset, or closed with rationale, without ever adding it twice to baseline.</p></td></tr>
            <tr className="border-b border-[#E7ECEE]"><th scope="row" className="py-2.5 pr-3 text-left align-top font-medium text-[#566268] sm:pr-5">GL account / posting</th><td className="py-2.5 align-top font-medium text-[#4D585D]">Not established</td></tr>
            <tr className="border-b border-[#E7ECEE]"><th scope="row" className="py-2.5 pr-3 text-left align-top font-medium text-[#566268] sm:pr-5">Recognition period</th><td className="py-2.5 align-top font-medium text-[#4D585D]">Pending evidence</td></tr>
            <tr className="border-b border-[#DCE4E7]"><th scope="row" className="py-3 pr-3 text-left align-top font-semibold text-[#1769AA] sm:pr-5">Next evidence request</th><td className="py-3 align-top"><p className="font-semibold leading-5 text-[#252A2C]">Start with the provider export</p><p className="mt-1 leading-5 text-[#566268]">Request Amazon reimbursement IDs, linked case references, and item-level amounts from Alderwick Partners. Use those identifiers to trace settlement, payout, bank, ledger, and reversal activity.</p></td></tr>
            <tr className="border-b border-[#E7ECEE]"><th scope="row" className="py-2.5 pr-3 text-left align-top font-medium text-[#566268] sm:pr-5">Owner</th><td className="py-2.5 align-top font-medium text-[#4D585D]">Not assigned in this view</td></tr>
            <tr><th scope="row" className="py-2.5 pr-3 text-left align-top font-medium text-[#566268] sm:pr-5">Due date</th><td className="py-2.5 align-top font-medium text-[#4D585D]">Not set</td></tr>
          </tbody>
        </table>
      </section>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E6E8] pt-5"><p className="max-w-[650px] text-[12px] leading-5 text-[#667074]">Trace the event trail to bind the claim to Amazon settlement, cash, ledger, and reversal evidence.</p><button type="button" data-demo-target="scene-zero-investigate" onClick={onInvestigate} className="relative inline-flex items-center gap-2 rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-black">Trace &amp; Reconcile Event Trail <ArrowRight className="h-3.5 w-3.5" /></button></div>
        </div>
      </div>
      </div>
    </motion.div>
    {ctaCursor ? <motion.span aria-hidden="true" initial={{ opacity: 0, x: 34, y: 22 }} animate={{ opacity: [0, 1, 1, 1], x: [34, 0, 0, 0], y: [22, 0, 0, 0], scale: [0.82, 1, 1, 0.82] }} transition={{ duration: 0.72, times: [0, 0.55, 0.8, 1], ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute z-[100]" style={{ left: ctaCursor.left, top: ctaCursor.top }}><MousePointer2 className="h-7 w-7 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" strokeWidth={1.25} /></motion.span> : null}
  </div>;
}
export function SceneZeroIntroduction({ onInvestigate, onGetInvestigationBasis, startInDetail = false, registerProgress }: { onInvestigate: () => void; onGetInvestigationBasis: () => void; startInDetail?: boolean; registerProgress: (handler: () => void) => void }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<ScenePhase>(reducedMotion || startInDetail ? "detail" : "inbox");
  const readViewProgress = useRef<() => void>(() => undefined);

  const advance = () => {
    if (phase === "inbox" || phase === "mail-click") setPhase("notification-open");
    else if (phase === "notification-open") setPhase("notification-expand");
    else if (phase === "notification-focus" || phase === "notification-expand") setPhase("notification-click");
    else if (phase === "notification-click" || phase === "notification-expanded") setPhase("notification-review-focus");
    else if (phase === "notification-review-focus") setPhase("notification-open-click");
    else if (phase === "notification-open-click") setPhase("workspace-focus");
    else if (phase === "workspace-focus") setPhase("workspace-hold");
    else if (phase === "workspace-hold") setPhase("workspace-retract");
    else if (phase === "workspace-retract") setPhase("workspace-see-more-focus");
    else if (phase === "workspace-see-more-focus") setPhase("workspace-click");
    else if (phase === "workspace-click") setPhase("detail");
    else readViewProgress.current();
  };

  useEffect(() => {
    registerProgress(advance);
  });

  useEffect(() => {
    if (reducedMotion || startInDetail) return;
    const nextPhase: Partial<Record<ScenePhase, { phase: ScenePhase; delay: number }>> = DEMO_AUTO_PLAYBACK_ENABLED ? {
      "notification-open": { phase: "notification-expand", delay: 800 },
      "notification-click": { phase: "notification-review-focus", delay: 1150 },
      "notification-review-focus": { phase: "notification-open-click", delay: 1200 },
      "notification-open-click": { phase: "workspace-focus", delay: 1100 },
      "workspace-focus": { phase: "workspace-hold", delay: 1500 },
      "workspace-hold": { phase: "workspace-retract", delay: 1500 },
      "workspace-retract": { phase: "workspace-see-more-focus", delay: 700 },
      "workspace-see-more-focus": { phase: "workspace-click", delay: 1000 },
    } : {
      "notification-open": { phase: "notification-expand", delay: 850 },
      "notification-focus": { phase: "notification-click", delay: 1050 },
      "notification-click": { phase: "notification-review-focus", delay: 1350 },
      "notification-review-focus": { phase: "notification-open-click", delay: 1050 },
      "notification-open-click": { phase: "workspace-focus", delay: 950 },
      "workspace-focus": { phase: "workspace-hold", delay: 1500 },
      "workspace-hold": { phase: "workspace-retract", delay: 1500 },
      "workspace-retract": { phase: "workspace-see-more-focus", delay: 800 },
      "workspace-see-more-focus": { phase: "workspace-click", delay: 900 },
    };
    const transition = nextPhase[phase];
    if (!transition) return;
    const timer = window.setTimeout(() => setPhase(transition.phase), transition.delay);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, startInDetail]);

  useEffect(() => {
    if (reducedMotion || phase !== "notification-expand") return;
    const timer = window.setTimeout(() => {
      document.querySelector<HTMLButtonElement>('[data-demo-target="notification-chevron"]')?.click();
    }, 700);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || phase !== "workspace-click") return;
    const timer = window.setTimeout(() => {
      document.querySelector<HTMLButtonElement>('[data-demo-target="notification-see-more"]')?.click();
    }, 650);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion]);

  const showInspectionCursor = DEMO_AUTO_PLAYBACK_ENABLED || phase === "inbox" || phase === "notification-open" || phase === "notification-expand" || phase === "notification-focus" || phase === "notification-click" || phase === "notification-review-focus" || phase === "workspace-see-more-focus" || phase === "workspace-click";

  return <main className="relative h-full min-h-0 w-full overflow-hidden bg-white text-[#18191A]">{showInspectionCursor ? <Cursor phase={phase} reducedMotion={reducedMotion} /> : null}<AnimatePresence mode="wait"><>{phase === "detail" ? <SceneZeroReadView key="read" onInvestigate={onInvestigate} onGetInvestigationBasis={onGetInvestigationBasis} skipAutoSequence={startInDetail} registerProgress={(handler) => { readViewProgress.current = handler; }} /> : <motion.div key={phase.startsWith("workspace-") ? "workspace" : "inbox"} initial={reducedMotion ? false : { opacity: 1 }} animate={{ scale: 1 }} transition={{ duration: reducedMotion ? 0 : phase === "workspace-focus" ? 0.8 : 0.45, ease: [0.22, 1, 0.36, 1] }} exit={{ opacity: 0, scale: 1.012 }} className="flex h-full min-h-0 flex-col"><InboxView phase={phase} reducedMotion={reducedMotion} embedded sceneZero onOpenCase={() => setPhase("detail")} onExpandNotification={() => setPhase("notification-click")} onOpenWorkspace={() => setPhase("workspace-focus")} onWorkspaceBuilt={() => setPhase((current) => current === "inbox" ? "notification-open" : current)} /></motion.div>}</></AnimatePresence></main>;
}

function NotificationWorkspace({ phase, onOpenCase, sceneZero = false }: { phase: ScenePhase; onOpenCase: () => void; sceneZero?: boolean }) {
  const caseActive = phase === "notification-open" || phase === "notification-click" || phase.startsWith("workspace-");
  const firstNotificationZoom = sceneZero && (phase === "workspace-focus" || phase === "workspace-hold");
  const seeMoreZoom = sceneZero && (phase === "workspace-see-more-focus" || phase === "workspace-click");
  const focusNotification = firstNotificationZoom || seeMoreZoom;
  const notificationScale = firstNotificationZoom ? 2.475 : seeMoreZoom ? 2.05 : 1;
  const [cursorReady, setCursorReady] = useState(false);
  useEffect(() => {
    if (!DEMO_AUTO_PLAYBACK_ENABLED) return;
    if (sceneZero || phase !== "notification-open") return;
    const moveTimer = window.setTimeout(() => setCursorReady(true), 520);
    const tapTimer = window.setTimeout(onOpenCase, 1480);
    return () => { window.clearTimeout(moveTimer); window.clearTimeout(tapTimer); };
  }, [onOpenCase, phase, sceneZero]);
  const rows = [
    { title: `${recoveryServiceName} reports $42,800 recovered`, meta: "Recovery engagement · Last 3 days", message: "Avenrow Commerce Group · Amazon US · Q1 2026 · ASIN B0MARGIN42 — the recovery is reported, but Margin still needs to establish whether Amazon paid it, where it settled, and how it belongs in the ledger.", read: false, action: true },
    { title: "Amazon case 1842 awaiting owner", meta: "Amazon case history · 18 minutes ago", message: "The provider case remains open in the Avenrow Commerce Group Q1 2026 close review.", read: true },
    { title: "Q1 settlement position needs review", meta: "Settlement records · 42 minutes ago", message: "A settlement period still needs to be matched to the payout record for the reported recovery.", read: true },
    { title: "Payout detail missing for one settlement period", meta: "Payout records · Yesterday", message: "One payout detail remains outside the connected Q1 2026 evidence set.", read: true },
  ];

  return <div className="min-h-full overflow-y-auto bg-white font-google-sans text-[#111827]">
    <div className="border-b border-[#DCE8EE] bg-white px-5 py-7 sm:px-7 lg:px-9 lg:py-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-start justify-between gap-4">
          <div><h1 data-demo-target="unresolved-question-heading" className="max-w-[860px] text-[28px] font-semibold leading-tight tracking-[-0.035em] text-[#18191A] sm:text-[40px]">Unresolved Financial Matters</h1><p className="mt-2.5 max-w-xl text-[13px] leading-6 text-[#66737F]">Review the reported recovery, connected evidence, and the financial questions that must be answered before close.</p></div>
          <button type="button" className="hidden h-9 items-center gap-2 rounded-md border border-[#DCE8EE] bg-white px-3 text-[12px] font-medium tracking-tight text-[#4D5B66] sm:inline-flex"><Settings2 className="h-3.5 w-3.5" /> Preferences</button>
        </div>
      </div>
    </div>
    <div className="bg-white px-5 py-4 sm:px-7 lg:px-9">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-wrap items-center gap-x-5 gap-y-2"><div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#0B74DE]" /><span className="text-[12px] text-[#66737F]">Unread</span><span className="text-[12px] font-semibold text-[#182026]">{caseActive ? "1" : "0"}</span></div><div className="flex items-center gap-2"><Clock3 className="h-3.5 w-3.5 text-[#66737F]" /><span className="text-[12px] text-[#66737F]">Inbox status</span><span className="text-[12px] font-semibold text-[#182026]">Live</span></div><div className="flex items-center gap-3"><button type="button" className="text-[12px] font-medium text-[#0B74DE]">Mark all read</button><span className="h-3 w-px bg-[#DCE8EE]" /><button type="button" className="text-[12px] font-medium text-[#4D5B66]">Refresh</button></div></div><div className="flex flex-wrap items-center gap-2"><div className="flex h-9 min-w-[190px] items-center gap-2 rounded-md border border-[#DCE8EE] bg-[#FAFAF7] px-3 text-[12px] text-[#8A97A2]"><Search className="h-3.5 w-3.5" />Search notifications</div><span className="rounded-md border border-[#DCE8EE] bg-white px-3 py-2 text-[12px] font-medium text-[#4D5B66]">All types</span><span className="rounded-md border border-[#DCE8EE] bg-white px-3 py-2 text-[12px] font-medium text-[#4D5B66]">All time</span></div></div>
    </div>
    <main className="mx-auto max-w-[1180px] px-5 py-6 sm:px-7 lg:px-9 lg:py-7"><h2 className="mb-3 text-[12px] font-medium tracking-tight text-[#66737F]">Last 3 days</h2><motion.div animate={{ scale: notificationScale, y: focusNotification ? -8 : 0 }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: seeMoreZoom ? "10% 28%" : "10% 2%" }} className="overflow-visible rounded-[10px] border border-[#DCE8EE] bg-white shadow-[0_1px_2px_rgba(24,32,38,0.03)]">{rows.map((row) => row.action ? <button key={row.title} type="button" data-demo-target={sceneZero ? "notification-see-more" : "reported-case"} onClick={onOpenCase} className={`group relative flex w-full items-start gap-3 border-b border-[#E7EEF2] bg-white px-4 py-4 text-left transition-colors last:border-0 sm:px-5 ${caseActive ? "hover:bg-[#FAFAFA]" : "hover:bg-[#FAFAFA]"}`}><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4B4E50]" /><div className="min-w-0 flex-1"><p className="text-[13px] font-bold leading-5 tracking-tight text-[#242627]">{row.title}</p><div className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] leading-5 text-[#6F7476]"><span>{row.meta}</span></div><p className="mt-2 max-w-2xl text-[12px] leading-5 text-[#4B4E50]">{row.message}</p><span className="mt-2 inline-flex text-[12px] font-semibold text-[#0B74DE]">See more</span></div>{cursorReady ? <motion.span aria-hidden="true" initial={{ opacity: 0, x: 28, y: 12 }} animate={{ opacity: [0, 1, 1, 0], x: [28, 0, 0, 0], y: [12, 0, 0, 0], scale: [0.8, 1, 1, 0.86] }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute right-5 top-1/2 z-10"><MousePointer2 className="h-6 w-6 fill-[#18191A] stroke-white drop-shadow-[0_2px_4px_rgba(15,34,39,0.3)]" strokeWidth={1.25} /></motion.span> : null}</button> : <div key={row.title} className="group flex items-start gap-3 border-b border-[#E7EEF2] bg-white px-4 py-4 opacity-60 transition-colors last:border-0 hover:bg-[#FAFAFA] sm:px-5"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B4B5B5]" /><div className="min-w-0 flex-1"><p className="text-[13px] font-semibold leading-5 tracking-tight text-[#4D5356]">{row.title}</p><div className="mt-1 text-[11px] leading-5 text-[#7C8285]">{row.meta}</div><p className="mt-2 max-w-2xl text-[12px] leading-5 text-[#667074]">{row.message}</p></div><span className="mt-2 inline-flex text-[11px] font-medium text-[#7C8285]">Opened</span></div>)}</motion.div><div className="mt-5 flex items-start gap-3 rounded-[9px] border border-[#DCE8EE] bg-white px-4 py-4 sm:px-5"><Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#66737F]" /><div><p className="text-[12px] font-semibold text-[#182026]">Engagement questions</p><p className="mt-1 text-[12px] leading-5 text-[#66737F]">Was the payout issued? Did the cash reach the account and ledger? Are reversals or offsets still open? Margin keeps these questions visible until the evidence supports a closeable financial position.</p></div></div></main>
  </div>;
}

function RecentlyResolvedExceptions({ onBuildComplete }: { onBuildComplete: () => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastExceptionRef = useRef<HTMLElement>(null);
  const completionRef = useRef(onBuildComplete);
  completionRef.current = onBuildComplete;
  const reducedMotion = useReducedMotion() ?? false;
  const [query, setQuery] = useState("");
  const [areaFilter, setAreaFilter] = useState("All areas");
  const [sortOrder, setSortOrder] = useState("newest");
  const [showDetails, setShowDetails] = useState(false);
  const [zoomHeading, setZoomHeading] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("0px 0px");
  const [zoomScrollPadding, setZoomScrollPadding] = useState(0);
  const exceptions = [
    { title: "Settlement variance reconciled", area: "Settlement", daysAgo: 2, resolution: "Matched the provider-reported result to an Amazon settlement batch and the corresponding ledger posting." },
    { title: "Duplicate recovery claim excluded", area: "Provider", daysAgo: 4, resolution: "Linked the duplicate to the original provider case and excluded it from the recoverable population." },
    { title: "Inbound receiving discrepancy closed", area: "Inventory", daysAgo: 6, resolution: "Compared carrier delivery with Amazon receiving records and documented the supported quantity adjustment." },
    { title: "Referral-fee overcharge corrected", area: "Fees", daysAgo: 9, resolution: "Verified the fee schedule against transaction detail and matched the correction to the settlement period." },
    { title: "Delayed refund matched", area: "Payout", daysAgo: 12, resolution: "Connected the later disbursement to its original order and assigned it to the correct close period." },
    { title: "Post-reimbursement inventory offset reviewed", area: "Inventory", daysAgo: 16, resolution: "Traced the subsequent inventory movement to the original event and confirmed no offset remained open." },
    { title: "Marketplace tax discrepancy classified", area: "Tax", daysAgo: 21, resolution: "Reconciled tax and marketplace settlement lines and documented the final accounting treatment." },
    { title: "Duplicate FBA recovery receivable reversed", area: "Settlement", daysAgo: 27, resolution: "Matched Amazon reimbursement event IDs to settlement activity, the provider invoice, and the GL subledger; confirmed part of the claimed principal had already been credited and reversed the duplicate receivable." },
    { title: "Reserve release assigned to the correct close period", area: "Payout", daysAgo: 33, resolution: "Matched the Amazon reserve release to settlement and bank value dates, moved recognition out of the initiation period, and reversed the premature quarter-end accrual." },
    { title: "Aged-inventory fee tier transition recalculated", area: "Fees", daysAgo: 39, resolution: "Rebuilt the effective-dated aged-inventory rate test from Amazon fee statements and monthly age bands, isolating a tier-transition overcharge from recurring storage expense." },
    { title: "CAD settlement FX variance separated from claim principal", area: "Settlement", daysAgo: 45, resolution: "Bridged the USD reimbursement claim to the CAD settlement and functional-currency ledger at the settlement-date rate, separating realized FX from recovery principal." },
    { title: "FBA disposal adjustment excluded from duplicate recovery exposure", area: "Inventory", daysAgo: 52, resolution: "Matched the removal-order quantity to the subsequent FBA inventory adjustment and cost-basis posting, confirming the disposal was already reflected and was not a second recoverable loss." },
    { title: "Provider success-fee accrual recalculated on net proceeds", area: "Provider", daysAgo: 60, resolution: "Recomputed the contractual fee against eligible Amazon proceeds after refunds, reversals, and offsets, then released the excess accrual tied to a payout that had not been issued." },
  ];
  const areas = ["All areas", "Settlement", "Provider", "Inventory", "Fees", "Payout", "Tax"];
  const normalizedQuery = query.trim().toLowerCase();
  const visibleExceptions = exceptions
    .filter((exception) => (areaFilter === "All areas" || exception.area === areaFilter)
      && (!normalizedQuery || `${exception.title} ${exception.area} ${exception.resolution}`.toLowerCase().includes(normalizedQuery)))
    .sort((a, b) => sortOrder === "newest" ? a.daysAgo - b.daysAgo : b.daysAgo - a.daysAgo);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let cancelled = false;
    const wait = (duration: number) => new Promise<void>((resolve) => window.setTimeout(resolve, duration));
    const scrollViewportToLastException = (duration: number) => new Promise<void>((resolve) => {
      const start = viewport.scrollTop;
      const anchor = lastExceptionRef.current;
      const viewportRect = viewport.getBoundingClientRect();
      const target = anchor
        ? Math.max(0, viewport.scrollTop + anchor.getBoundingClientRect().bottom - viewportRect.bottom)
        : Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      const distance = target - start;
      const started = performance.now();
      const tick = (now: number) => {
        if (cancelled) { resolve(); return; }
        const progress = Math.min(1, (now - started) / duration);
        viewport.scrollTop = start + distance * progress;
        if (progress < 1) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    const run = async () => {
      if (reducedMotion) {
        setShowDetails(true);
        completionRef.current();
        return;
      }
      await wait(900);
      if (cancelled) return;
      setShowDetails(true);
      await wait(2500);
      if (cancelled) return;
      const content = contentRef.current;
      const heading = headingRef.current;
      if (content && heading) {
        const contentRect = content.getBoundingClientRect();
        const headingRect = heading.getBoundingClientRect();
        setZoomOrigin(`${headingRect.left - contentRect.left}px ${headingRect.top - contentRect.top}px`);
        setZoomScrollPadding(Math.max(1600, content.scrollHeight * 4.2));
      }
      await wait(40);
      if (cancelled) return;
      setZoomHeading(true);
      await wait(800);
      if (cancelled) return;
      await wait(1100);
      if (cancelled) return;
      await scrollViewportToLastException(4800);
      if (cancelled) return;
      await wait(1500);
      if (cancelled) return;
      setZoomHeading(false);
      setZoomScrollPadding(0);
      await wait(800);
      if (cancelled) return;
      await wait(1000);
      if (!cancelled) completionRef.current();
    };
    void run();
    return () => { cancelled = true; };
  }, [reducedMotion]);

  return <div ref={viewportRef} style={{ height: "min(48rem, calc(100vh - 14rem))", minHeight: 320 }} className="h-full min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain bg-[#FBFBFA] font-google-sans text-[#182026]">
    <motion.div ref={contentRef} animate={{ scale: zoomHeading ? 4 : 1 }} transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: zoomOrigin, paddingBottom: zoomScrollPadding }} className="min-h-full px-5 py-7 sm:px-7 sm:py-9 lg:px-9">
    <div className="mx-auto w-full max-w-[1180px]">
      <section aria-label="Recently resolved exceptions" className="max-w-[760px]">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#899398]">Close management</p>
          <h1 ref={headingRef} className="mt-2 text-[23px] font-semibold leading-tight tracking-[-0.03em] text-[#20282C] sm:text-[28px]">Recently resolved exceptions</h1>
          <p className="mt-2 max-w-[640px] text-[12px] leading-5 text-[#69757B]">Closed exceptions stay searchable with the source evidence and treatment that supported each resolution.</p>
        </motion.div>

        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : 10 }} transition={{ duration: reducedMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }} aria-hidden={!showDetails} className={`mt-6 ${showDetails ? "" : "pointer-events-none"}`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-[6px] border border-[#DCE2E3] bg-white px-3 text-[#879196] sm:max-w-[390px]">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <input aria-label="Search resolved exceptions" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search exceptions or resolution details" className="min-w-0 flex-1 bg-transparent text-[11px] text-[#374247] outline-none placeholder:text-[#9AA3A6]" />
          </label>
          <select aria-label="Filter exceptions by area" value={areaFilter} onChange={(event) => setAreaFilter(event.target.value)} className="h-10 rounded-[6px] border border-[#DCE2E3] bg-white px-3 text-[11px] text-[#4D585D] outline-none focus:border-[#AAB6B9]">
            {areas.map((area) => <option key={area}>{area}</option>)}
          </select>
          <select aria-label="Sort exceptions" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="h-10 rounded-[6px] border border-[#DCE2E3] bg-white px-3 text-[11px] text-[#4D585D] outline-none focus:border-[#AAB6B9]">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        <p className="mt-4 text-[10px] text-[#899398]">{visibleExceptions.length} {visibleExceptions.length === 1 ? "exception" : "exceptions"}</p>
        <div className="mt-1">
          {visibleExceptions.map((exception, index) => <motion.article key={exception.title} ref={exception.title === "Provider success-fee accrual recalculated on net proceeds" ? lastExceptionRef : undefined} initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : 10 }} transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion || !showDetails ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }} className="border-b border-[#E2E7E8] py-4 last:border-b-0">
            <h2 className="text-[13px] font-semibold tracking-tight text-[#273136]">{exception.title}</h2>
            <p className="mt-1 text-[10px] text-[#899398]">{exception.area} · Resolved {exception.daysAgo} days ago</p>
            <p className="mt-2 max-w-[680px] text-[11px] leading-5 text-[#657176]">{exception.resolution}</p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-medium text-[#64806F]"><CheckCircle2 className="h-3 w-3" />Resolved</span>
          </motion.article>)}
          {visibleExceptions.length === 0 ? <p className="border-b border-[#E2E7E8] py-8 text-[12px] text-[#69757B]">No resolved exceptions match those filters.</p> : null}
        </div>
        </motion.div>
      </section>
    </div>
    </motion.div>
  </div>;
}

function InboxView({ phase, reducedMotion, embedded, onOpenCase, onExpandNotification, onOpenWorkspace, onWorkspaceBuilt, sceneZero = false }: { phase: ScenePhase; reducedMotion: boolean; embedded: boolean; onOpenCase: () => void; onExpandNotification?: () => void; onOpenWorkspace?: () => void; onWorkspaceBuilt?: () => void; sceneZero?: boolean }) {
  return (
    <div className={sceneZero ? "relative h-full min-h-0 flex-1" : "relative min-h-[calc(100vh-68px)] flex-1"}>
      {(!sceneZero || phase === "workspace-focus" || phase === "workspace-hold" || phase === "workspace-retract" || phase === "workspace-see-more-focus" || phase === "workspace-click") ? <NotificationWorkspace phase={phase} onOpenCase={onOpenCase} sceneZero={sceneZero} /> : <RecentlyResolvedExceptions onBuildComplete={onWorkspaceBuilt ?? (() => undefined)} />}
      <AnimatePresence>{phase === "notification-open" || phase === "notification-focus" || phase === "notification-expand" || phase === "notification-expanded" || phase === "notification-click" || phase === "notification-review-focus" || phase === "notification-open-click" ? <NotificationPanel phase={phase} expanded={phase === "notification-click" || phase === "notification-expanded" || phase === "notification-review-focus" || phase === "notification-open-click"} onExpand={onExpandNotification} onOpenWorkspace={onOpenWorkspace} /> : null}</AnimatePresence>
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
                <h1 className="text-[20px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[24px]">Financial question</h1>
                <span className="rounded-full bg-[#F0F0F0] px-2.5 py-1 text-[10px] text-[#77797A]">Unverified</span>
              </div>
              <p className="mt-2 text-[12px] text-[#77797A]">Provider reports: ${reportedAmount.toLocaleString("en-US")} recovered</p>
              <p className="mt-1 text-[12px] text-[#77797A]">Avenrow Commerce Group · Amazon US · Q1 2026 · ASIN B0MARGIN42 · Provider case 1842</p>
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
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-tight ${styles[tone]}`}>{children}</span>;
}

function MetaRow({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) {
  return <div className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] py-3 last:border-0"><div className="flex items-center gap-2 text-[11px] text-[#77797A]"><Icon className="h-3.5 w-3.5 text-[#9A9B9B]" strokeWidth={1.7} />{label}</div><span className="text-right text-[11px] font-semibold tracking-tight text-[#282A2B]">{value}</span></div>;
}

function SourceRecord({ label, available }: { label: string; available: boolean }) {
  return <div className={`flex items-center justify-between gap-3 rounded-[7px] border px-3 py-2.5 ${available ? "border-[#E7E7E7] bg-[#FCFCFC]" : "border-[#F0D8D1] bg-[#FFF9F7]"}`}><div className="flex min-w-0 items-center gap-2.5">{available ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#5E896B]" strokeWidth={1.8} /> : <CircleAlert className="h-3.5 w-3.5 shrink-0 text-[#C66755]" strokeWidth={1.8} />}<span className="truncate text-[11px] tracking-tight text-[#414344]">{label}</span></div><span className={`shrink-0 text-[10px] font-semibold ${available ? "text-[#5E896B]" : "text-[#C66755]"}`}>{available ? "Available" : "Missing"}</span></div>;
}

function IntakeWorkspace({ onOpenCase }: { onOpenCase: () => void }) {
  return <div className="min-h-full overflow-y-auto bg-[#FBFBFB] px-5 py-6 sm:px-8 sm:py-7 lg:px-10"><div className="mx-auto w-full max-w-[1120px]">
    <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#E4E4E4] pb-5"><div className="min-w-0"><div className="mb-2 flex items-center gap-2 text-[10px] font-semibold tracking-tight text-[#9A9B9B]"><span>Financial questions</span><span className="text-[#C3C4C4]">/</span><span>Open position review</span></div><div className="flex flex-wrap items-center gap-2.5"><h1 className="text-[19px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[24px]">Financial question</h1><StatusPill>Unverified</StatusPill></div><p className="mt-2 text-[12px] text-[#77797A]">Avenrow Commerce Group · Amazon US · ASIN B0MARGIN42 · January 1–March 31</p></div><div className="flex items-center gap-2"><button type="button" className="hidden rounded-[7px] border border-[#DEDEDE] bg-white px-3 py-2 text-[11px] font-semibold text-[#525455] sm:inline-flex">Assign owner</button><button type="button" className="rounded-[7px] border border-[#DEDEDE] bg-white px-3 py-2 text-[11px] font-semibold text-[#525455]">Case menu</button></div></div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#DCE8F5] bg-[#F5F9FE] px-4 py-3"><div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-[#0B74DE]" /><span className="text-[12px] font-medium text-[#2B4B68]">Provider reported a recovery</span></div><span className="text-[17px] font-semibold tracking-tight text-[#0B5FAF]">$42,800</span></div>
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(270px,0.8fr)]"><section className="rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:px-7 sm:py-6"><div className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] pb-4"><div><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#25292A]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Financial question</h2></div><p className="mt-2 max-w-[480px] text-[13px] leading-5 text-[#555758]">What happened to the reported reimbursement, and what does the available evidence actually support?</p></div><span className="hidden text-[10px] font-semibold tracking-tight text-[#A0A1A1] sm:block">Case 1842</span></div><div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2"><div><p className="text-[10px] tracking-tight text-[#9A9B9B]">Reported amount</p><p className="mt-1 text-[20px] font-semibold tracking-tight text-[#18191A]">$42,800</p></div><div><p className="text-[10px] tracking-tight text-[#9A9B9B]">Current state</p><p className="mt-2"><StatusPill>Unverified</StatusPill></p></div><div><p className="text-[10px] tracking-tight text-[#9A9B9B]">Owner</p><p className="mt-1 text-[12px] font-semibold text-[#454748]">Not established</p></div><div><p className="text-[10px] tracking-tight text-[#9A9B9B]">Closure</p><p className="mt-1 text-[12px] font-semibold text-[#454748]">Not established</p></div></div><div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EEEEEE] pt-4"><p className="text-[11px] leading-4 text-[#77797A]">First establish what the reported value means.</p><SceneCursorTarget scene={1} label="Open reported case" targetId="reported-case" completeLabel="Case opened" onCommit={onOpenCase} /></div></section><section className="rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:px-6 sm:py-6"><div className="mb-2 flex items-center gap-2"><Building2 className="h-4 w-4 text-[#25292A]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Case context</h2></div><div className="mt-2"><MetaRow icon={Building2} label="Entity" value="Avenrow Commerce Group" /><MetaRow icon={Store} label="Marketplace" value="Amazon US" /><MetaRow icon={CalendarDays} label="Period" value="Jan 1–Mar 31" /><MetaRow icon={FileText} label="Account" value="Account A" /><MetaRow icon={FileText} label="ASIN" value="B0MARGIN42" /><MetaRow icon={FileText} label="Provider case" value="1842" /><MetaRow icon={LockKeyhole} label="Review mode" value="Read-only" /></div></section></div>
    <section className="mt-5 rounded-[9px] border border-[#DEDEDE] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(24,32,38,0.02)] sm:px-7 sm:py-6"><div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#EEEEEE] pb-4"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Source records</h2><p className="mt-1 text-[11px] text-[#77797A]">6 expected · 5 reviewed · 1 missing</p></div><span className="text-[10px] font-semibold tracking-tight text-[#9A9B9B]">Synthetic case</span></div><div className="mt-4 grid gap-2 sm:grid-cols-2"><SourceRecord label="Provider recovery report" available /><SourceRecord label="Amazon settlement records" available /><SourceRecord label="Inventory movement records" available /><SourceRecord label="Amazon case history" available /><SourceRecord label="Payout detail for one settlement period" available={false} /><SourceRecord label="Accounting ledger" available /></div></section>
    <section className="mt-5 mb-3 flex items-start gap-3 rounded-[9px] border border-[#E4E4E4] bg-[#F7F7F7] px-5 py-4 sm:px-6"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#77797A]" strokeWidth={1.7} /><div><h2 className="text-[12px] font-semibold text-[#363839]">Current position</h2><p className="mt-1 max-w-[850px] text-[12px] leading-5 text-[#666869]">The provider has reported $42,800 recovered. Margin has not yet established whether that amount is supported, paid, reconciled, reversed, or still unresolved.</p></div></section>
  </div></div>;
}

function EmbeddedIntakeWorkspace({ onAddonComplete }: { onAddonComplete?: () => void }) {
  const flow = useDemoFlow();
  const viewportRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "available" | "attention">("all");
  const [showProcessed, setShowProcessed] = useState(false);
  const [cursor, setCursor] = useState<{ left: number; top: number; key: number } | null>(null);
  const records = [
    { reference: "Q1-FBA-0001", title: "Provider recovery report", summary: "The provider reports $42,800 recovered, but the amount remains a reported position until the payout and ledger path is established.", source: "Provider report", scope: "Avenrow Commerce Group · Amazon US · Q1", state: "Reported", status: "Open", tone: "blue", movement: "Reported position", readiness: "Financial basis pending", detail: "Provider-reported recovery" },
    { reference: "Q1-FBA-0002", title: "Amazon settlement records", summary: "Settlement activity is available for the review period and is being matched to the reported reimbursement event.", source: "Amazon settlement records", scope: "January 1–March 31 · Amazon US", state: "Available", status: "In review", tone: "green", movement: "Source connected", readiness: "Settlement relationship under review", detail: "Settlement source" },
    { reference: "Q1-FBA-0003", title: "Inventory movement records", summary: "The underlying units and inventory movement are available to test whether the reported event belongs to this reimbursement position.", source: "Inventory movement records", scope: "ASIN B0MARGIN42 · Account A", state: "Available", status: "In review", tone: "green", movement: "Source connected", readiness: "Event identity under review", detail: "Operational source" },
    { reference: "Q1-FBA-0004", title: "Amazon case history", summary: "Provider case 1842 is connected as correspondence evidence. Case activity explains the claim but does not prove that cash was paid.", source: "Amazon case history", scope: "Provider case 1842 · Q1 close", state: "Available", status: "In review", tone: "blue", movement: "Evidence linked", readiness: "Approval fact requires payout test", detail: "Correspondence source" },
    { reference: "Q1-FBA-0005", title: "Payout records", summary: "Payout detail for one settlement period is partial. The cash-to-ledger relationship remains open; the reported amount remains unverified for the close.", source: "Payout records", scope: "One settlement period · Amazon US", state: "Partial", status: "Open", tone: "red", movement: "Evidence blocker", readiness: "Payout-to-ledger match required", detail: "Partial financial source" },
    { reference: "Q1-FBA-0006", title: "Accounting ledger", summary: "The ledger trail is available for comparison, but it cannot establish receipt of the reimbursement without the missing payout detail.", source: "Accounting ledger", scope: "Avenrow Commerce Group · Account A", state: "Available", status: "In review", tone: "green", movement: "Source connected", readiness: "Ledger treatment pending match", detail: "Accounting source" },
  ];
  const visibleRecords = records.filter((record) => {
    const matchesQuery = !query.trim() || Object.values(record).join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === "all" || (activeFilter === "available" ? record.state === "Available" : record.state === "Partial" || record.status === "Open");
    return matchesQuery && matchesFilter && (showProcessed || record.movement !== "Evidence linked");
  });
  const availableCount = records.filter((record) => record.state === "Available").length;
  const partialCount = records.filter((record) => record.state === "Partial").length;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let cancelled = false;
    let cursorKey = 0;
    const wait = (duration: number) => new Promise<void>((resolve) => window.setTimeout(resolve, duration));
    const scrollTo = (top: number, duration: number) => new Promise<void>((resolve) => {
      const start = viewport.scrollTop;
      const distance = top - start;
      const started = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - started) / duration);
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        viewport.scrollTop = start + distance * eased;
        if (progress < 1) requestAnimationFrame(tick); else resolve();
      };
      requestAnimationFrame(tick);
    });
    const scrollTargetIntoView = async (selector: string, duration = 650) => {
      const target = viewport.querySelector<HTMLElement>(selector);
      if (!target) return;
      const viewRect = viewport.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const desiredTop = selector.includes("review-boundary") ? viewRect.bottom - rect.height - 24 : viewRect.top + viewport.clientHeight * 0.38 - rect.height / 2;
      await scrollTo(viewport.scrollTop + rect.top - desiredTop, duration);
    };
    const clickWithCursor = async (selector: string) => {
      const target = viewport.querySelector<HTMLButtonElement>(selector);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      setCursor({ left: rect.left + rect.width * 0.58, top: rect.top + rect.height * 0.55, key: ++cursorKey });
      await wait(650);
      if (cancelled) return;
      target.click();
      await wait(400);
      setCursor(null);
    };
    const run = async () => {
      await scrollTargetIntoView('[data-demo-scroll="question"]');

      await scrollTargetIntoView('[data-demo-target="intake-filter-available"]');
      await clickWithCursor('[data-demo-target="intake-filter-available"]');
      if (cancelled) return;

      await scrollTargetIntoView('[data-demo-scroll="settlement-record"]', 800);
      await scrollTo(viewport.scrollHeight - viewport.clientHeight, 1500);

      await scrollTargetIntoView('[data-demo-target="intake-filter-attention"]');
      await clickWithCursor('[data-demo-target="intake-filter-attention"]');
      if (cancelled) return;

      await scrollTargetIntoView('[data-demo-target="intake-show-processed"]');
      await clickWithCursor('[data-demo-target="intake-show-processed"]');
      if (cancelled) return;
      await scrollTo(viewport.scrollHeight - viewport.clientHeight, 1250);
      await scrollTargetIntoView('[data-demo-target="review-boundary"]', 650);
      await clickWithCursor('[data-demo-target="review-boundary"]');
    };
    void run();
    return () => { cancelled = true; };
  }, []);

  const toneClass = (tone: string) => tone === "red" ? "bg-[#FFF1F2] text-[#A23A3A]" : tone === "blue" ? "bg-[#EFF6FF] text-[#1769AA]" : "bg-[#EEF9F3] text-[#26704E]";
  const markerClass = (tone: string) => tone === "red" ? "bg-[#A23A3A]" : tone === "blue" ? "bg-[#0B74DE]" : "bg-[#4F8067]";

  return (
    <main ref={viewportRef} className="relative h-full min-h-0 w-full overflow-x-hidden overflow-y-auto bg-white text-[#182026]">
      <div className="mx-auto min-w-0 max-w-[1120px] px-3 py-5 font-google-sans sm:px-6 sm:py-7 lg:px-10 lg:py-8">
        <section aria-label="Q1 financial position review register" className="overflow-visible bg-transparent p-0">
          <header className="mb-4 border-b border-[#E5ECEF] pb-4">
            <h1 className="font-google-sans max-w-[860px] text-[28px] font-semibold leading-tight tracking-[-0.035em] text-[#18191A] sm:text-[40px]">Investigation basis</h1>
            <p className="mt-3 max-w-4xl text-[13px] leading-6 text-[#667074]">Margin is testing the provider-reported recovery against the underlying Amazon event, settlement, payout, and ledger evidence.</p>
          </header>

          <div className="mt-4 grid gap-x-8 gap-y-3 rounded-[9px] border border-[#DCE4E7] bg-[#F8FAFB] px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(260px,0.72fr)] sm:items-end">
            <div className="text-[12px] text-[#69757B]">Avenrow Commerce Group · Amazon US · ASIN B0MARGIN42 · Synthetic · Q1 2026</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#69757B]">
              <span>Provider case 1842 · Reported · Account A · Read-only</span>
              <span className="font-semibold text-[#0B74DE]">{availableCount} available source records · {partialCount} partial</span>
            </div>
          </div>

          <div data-demo-scroll="question" className="mt-5 rounded-[10px] border border-[#DCE4E7] bg-white px-4 py-4 sm:px-5 sm:py-5">
            <p className="max-w-5xl text-[13px] font-normal leading-6 text-[#667074]">The current question is whether the provider-reported <span className="font-semibold text-[#0B74DE]">$42,800</span> can be supported as paid, reconciled, reversed, or unresolved.</p>
            <p className="mt-3 max-w-4xl text-[13px] leading-6 text-[#667074]">The partial payout detail prevents the investigation from establishing that position.</p>
          </div>

          <p className="mt-4 max-w-5xl rounded-[8px] border border-[#D7E4EA] bg-[#F6FAFC] px-4 py-3 text-[13px] font-medium leading-6 text-[#1769AA]">The reported recovery is recorded as a controlled investigation, not as settled cash. Each source is being tested against the same reimbursement question.</p>

          <div className="mt-4 flex max-w-[300px] items-center gap-2 rounded-[8px] border border-[#D8E3E8] bg-[#FBFCFD] px-3 h-10"><Search className="h-3.5 w-3.5 text-[#8A99A3]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search investigation records" className="w-full bg-transparent text-[12px] outline-none placeholder:text-[#9AA7B0]" /></div>
          <div className="relative mt-3 flex flex-wrap items-center gap-2">
            {(["all", "available", "attention"] as const).map((filter) => <button key={filter} type="button" data-demo-target={filter === "available" ? "intake-filter-available" : filter === "attention" ? "intake-filter-attention" : undefined} onClick={() => setActiveFilter(filter)} className={`rounded-[5px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${activeFilter === filter ? "border-[#0B74DE] bg-[#EFF6FF] text-[#1769AA]" : "border-[#E9E9EC] bg-white text-[#66737F] hover:bg-[#FAFAFB]"}`}>{filter === "all" ? "All records" : filter === "available" ? "Available evidence" : "Needs attention"}</button>)}
            <button type="button" data-demo-target="intake-show-processed" onClick={() => setShowProcessed((current) => !current)} className="rounded-[5px] border border-[#E9E9EC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#66737F]">{showProcessed ? "Hide processed" : "Show processed"}</button>
            <button type="button" className="inline-flex items-center rounded-[5px] border border-[#E9E9EC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#66737F] hover:bg-[#FAFAFB]"><Download className="mr-2 h-3 w-3" />Export investigation</button>
          </div>

          <div className="mt-5 overflow-hidden rounded-[10px] border border-[#E1E7E9] bg-white shadow-[0_1px_2px_rgba(24,32,38,0.03)]">
            {visibleRecords.map((record, index) => <article key={record.reference} data-demo-scroll={record.reference === "Q1-FBA-0002" ? "settlement-record" : undefined} className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-4 border-b border-[#E7ECEE] px-4 py-4 text-[12px] last:border-b-0 sm:grid-cols-[38px_minmax(0,1fr)] sm:px-5">
              {index < visibleRecords.length - 1 ? <span className="absolute bottom-[-1px] left-[11px] top-[54px] w-px bg-[#C9D6DE] sm:left-[12px]" aria-hidden="true" /> : null}
              <span className={`relative z-10 ml-[9px] mt-2 h-1 w-1 rounded-full ${markerClass(record.tone)}`} aria-label={`${record.state} record`} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><p className="text-[13px] font-semibold tracking-tight text-[#252A2C]">{record.reference} · {record.title}</p><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${toneClass(record.tone)}`}>{record.state}</span></div>
                <p className="mt-1 text-[11px] text-[#7A858A]">{record.source} · {record.scope}</p>
                <p className="mt-2 text-[12px] font-semibold text-[#36404A]">{record.detail}: {record.summary}</p>
                <p className="mt-2 text-[12px] font-semibold leading-5 text-[#36404A]">{record.movement} · {record.readiness}</p>
                <p className="mt-1 text-[12px] leading-5 text-[#667074]">Evidence lineage: <span className="font-semibold text-[#36404A]">{record.source}</span> — this record remains attached to the investigation and its financial question.</p>
                <p className="mt-1 text-[12px] leading-5 text-[#667074]">Control decision: {record.state === "Partial" ? "Hold the position until the payout source is supplied and matched." : record.state === "Reported" ? "Keep the provider amount visible without treating it as reconciled cash." : "Keep the source connected while Margin tests the reimbursement relationship."}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3"><span className="text-[12px] font-semibold text-[#36404A]">Next controlled step: {record.state === "Partial" ? "Resolve payout evidence gap" : record.state === "Reported" ? "Open review boundary" : "Test evidence relationship"}</span></div>
              </div>
            </article>)}
            {visibleRecords.length === 0 ? <div className="px-6 py-20 text-center text-[12px] text-[#7B8A97]">No investigation records match this search.</div> : null}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5ECEF] pt-4"><p className="text-[12px] font-medium text-[#7A858A]">Read-only investigation register. Nothing submits from this scene.</p>{onAddonComplete ? <button type="button" data-demo-target="review-boundary" onClick={onAddonComplete} className="relative inline-flex min-h-10 items-center gap-2 rounded-[8px] border border-[#18191A] bg-[#18191A] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#303233]">Open review boundary</button> : <SceneCursorTarget scene={1} label="Open review boundary" targetId="review-boundary" completeLabel="Review boundary opened" />}</div>
        </section>
      </div>
      {cursor ? <motion.span key={cursor.key} aria-hidden="true" initial={{ opacity: 0, x: 22, y: 17 }} animate={{ opacity: [0, 1, 1, 1, 0], x: [22, 0, 0, 0, 0], y: [17, 0, 0, 0, 0] }} transition={{ duration: 1.1, times: [0, 0.2, 0.68, 0.88, 1], ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none fixed z-50" style={{ left: cursor.left, top: cursor.top }}><MousePointer2 className="h-6 w-6 fill-white stroke-[#18191A] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" strokeWidth={1.25} /></motion.span> : null}
    </main>
  );
}

export default function DemoSceneOne({ embedded = false, onAddonComplete }: { embedded?: boolean; onAddonComplete?: () => void }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [phase, setPhase] = useState<ScenePhase>(reducedMotion && !embedded ? "detail" : "inbox");

  useEffect(() => {
    if (embedded) return;
    if (reducedMotion) {
      setPhase("detail");
      return;
    }

    const timeline: Array<[number, ScenePhase]> = [[850, "mail-click"], [2450, "notification-expand"], [3500, "notification-click"], [5550, "notification-expanded"], [6550, "notification-open-click"], [7200, "workspace-focus"], [9200, "workspace-click"], [10050, "detail"]];
    const timers = timeline.map(([delay, nextPhase]) => window.setTimeout(() => setPhase(nextPhase), delay));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const isDetail = phase === "detail";
  const badge = phase === "inbox" ? "4" : "5+";

  if (embedded) return <EmbeddedIntakeWorkspace onAddonComplete={onAddonComplete} />;

  return (
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-white text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-white" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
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
