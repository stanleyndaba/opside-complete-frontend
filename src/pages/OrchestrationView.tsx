import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileInput,
  FileCheck2,
  Landmark,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { accountingSources } from "@/components/landing/AccountingIntegrationField";

export type ErpDiagramPhase = "hub" | "icons" | "icon-hold" | "icons-exit" | "cards" | "focus-first" | "scroll" | "scroll-hold" | "zoom-out" | "finished";

type Point = { x: number; y: number };
type Source = {
  id: string;
  name: string;
  detail: string;
  icon: LucideIcon;
  logos?: { src: string; alt: string }[];
  x: number;
  y: number;
  laneX: number;
  delay: number;
};

const marginNode: Point = { x: 22, y: 50 };
const intakePoint: Point = { x: 34, y: 50 };
const sources: Source[] = [
  { id: "amazon", name: "Amazon reports", detail: "Orders · fees · inventory · reimbursements", icon: Database, logos: [{ src: "/amazon-logo-transparent-circle.png", alt: "Amazon" }], x: 76, y: 12, laneX: 58, delay: 0.45 },
  { id: "bank", name: "Bank & settlement", detail: "Payouts · deposits · settlement lines", icon: Landmark, x: 76, y: 29, laneX: 55, delay: 0.7 },
  { id: "erp", name: "ERP & accounting", detail: "Ledger · chart of accounts · close", icon: ClipboardCheck, logos: [{ src: "/quickbooks.png", alt: "QuickBooks" }, { src: "/xero.png", alt: "Xero" }], x: 76, y: 46, laneX: 52, delay: 0.95 },
  { id: "warehouse", name: "Warehouse & 3PL", detail: "Receiving · inventory · carrier events", icon: Boxes, x: 76, y: 63, laneX: 49, delay: 1.2 },
  { id: "evidence", name: "Evidence channels", detail: "Email · case records · shared files", icon: FileCheck2, logos: [{ src: "/gmailicon.png", alt: "Gmail" }, { src: "/Driveboy.png", alt: "Google Drive" }], x: 76, y: 80, laneX: 46, delay: 1.45 },
];

const percentPoint = (point: Point) => ({ x: point.x * 10, y: point.y * 6.4 });
function sourceRoute(source: Source): Point[] {
  return [
    { x: 58, y: source.y },
    { x: source.laneX, y: source.y },
    { x: source.laneX, y: marginNode.y },
    intakePoint,
    marginNode,
  ];
}
function pathFrom(points: Point[]) {
  return points.map((point, index) => {
    const position = percentPoint(point);
    return `${index === 0 ? "M" : "L"} ${position.x} ${position.y}`;
  }).join(" ");
}

function SourceCard({ source, reduceMotion, showLogos = true, visible = true, revealDelay = source.delay, staged = false }: { source: Source; reduceMotion: boolean; showLogos?: boolean; visible?: boolean; revealDelay?: number; staged?: boolean }) {
  const Icon = source.icon;
  return (
    <div className="absolute z-30 -translate-x-1/2 -translate-y-1/2" style={{ left: `${source.x}%`, top: `${source.y}%`, width: showLogos ? "min(360px, calc(100vw - 190px))" : "min(360px, calc(100vw - 230px))" }}>
      <motion.div
        initial={reduceMotion || staged ? false : { opacity: 0, x: 28, scale: 0.94 }}
        animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 24, scale: 1 }}
        transition={{ delay: reduceMotion ? 0 : staged && visible ? revealDelay : staged ? 0 : source.delay, duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-h-[62px] items-center gap-2.5 rounded-xl bg-white/95 px-2.5 py-2 shadow-[0_6px_18px_rgba(24,32,38,0.055)] sm:min-h-[68px] sm:gap-3 sm:px-3.5 sm:py-2.5"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F4F4] text-[#586A70] sm:h-9 sm:w-9"><Icon className="h-4 w-4 sm:h-[17px] sm:w-[17px]" strokeWidth={1.7} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold leading-4 text-[#29373C] sm:text-[12px]">{source.name}</span>
          <span className="mt-0.5 block text-[8px] leading-3.5 text-[#78868A] sm:text-[10px] sm:leading-4">{source.detail}</span>
        </span>
        {showLogos && source.logos ? <span className="flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label={source.logos.map((logo) => logo.alt).join(", ")}>
          {source.logos.map((logo) => <span key={logo.src} className="flex h-5 w-5 items-center justify-center rounded-md border border-[#EDF0F0] bg-white p-0.5 sm:h-7 sm:w-7 sm:p-1"><img src={logo.src} alt={logo.alt} className="h-full w-full object-contain" /></span>)}
        </span> : null}
      </motion.div>
    </div>
  );
}

const carouselCategoryCards = sources.map((source, index) => ({
  ...source,
  x: 80,
  laneX: 60,
  delay: 0.45 + index * 0.18,
}));
const connectionIcons = accountingSources.map((integration, index) => ({
  ...integration,
  x: 7.25 + (index % 4) * 7.5,
  y: 17.5 + Math.floor(index / 4) * 13,
  delay: 0.25 + index * 0.055,
}));
const erpHub: Point = { x: 45, y: 50 };
const erpIntake: Point = { x: 51, y: 50 };
const erpIconTrunkX = 40;
const erpCardTrunkX = 60;

function integrationRoute(integration: (typeof connectionIcons)[number]): Point[] {
  return [
    { x: integration.x + 2.6, y: integration.y },
    { x: erpIconTrunkX, y: integration.y },
    { x: erpIconTrunkX, y: erpHub.y },
    erpIntake,
    erpHub,
  ];
}

function categoryRoute(source: Source): Point[] {
  return [
    { x: 64, y: source.y },
    { x: erpCardTrunkX, y: source.y },
    { x: erpCardTrunkX, y: erpHub.y },
    erpIntake,
    erpHub,
  ];
}

export function CarouselOrchestrationDiagram({ className, phase }: { className: string; phase: ErpDiagramPhase }) {
  const reduceMotion = useReducedMotion() ?? false;
  const iconsVisible = phase === "icons" || phase === "icon-hold";
  const cardsVisible = phase === "cards" || phase === "focus-first" || phase === "scroll" || phase === "scroll-hold" || phase === "zoom-out" || phase === "finished";
  const zoomed = phase === "icons-exit" || phase === "focus-first" || phase === "scroll" || phase === "scroll-hold";
  const cardsScrolling = phase === "scroll" || phase === "scroll-hold";
  const keepCardZoomOrigin = zoomed || phase === "zoom-out";
  const zoomScale = phase === "icons-exit" ? 1.18 : phase === "focus-first" || phase === "scroll" || phase === "scroll-hold" ? 1.22 : 1;

  return (
    <div className={`relative mx-auto ${className} w-full max-w-6xl`} aria-label="All connected systems flow through Margin to five platform categories" data-sequence-phase={phase}>
      <div className="absolute right-[3%] top-[2%] z-10 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#899497] sm:right-[4%] sm:top-[1%]">Platform Sources</div>
      <motion.div className="absolute inset-0" animate={{ scale: zoomScale }} style={{ transformOrigin: phase === "icons-exit" ? "45% 50%" : keepCardZoomOrigin ? "80% 12%" : "50% 50%" }} transition={{ duration: reduceMotion ? 0 : phase === "focus-first" || phase === "icons-exit" ? 0.8 : phase === "zoom-out" ? 0.8 : 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 640" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <motion.path d={pathFrom([{ x: erpIconTrunkX, y: 10 }, { x: erpIconTrunkX, y: 90 }])} stroke="#D1D5DB" strokeWidth="1" initial={false} animate={{ pathLength: iconsVisible ? 1 : 0, opacity: iconsVisible ? 0.58 : 0 }} transition={{ delay: reduceMotion ? 0 : iconsVisible ? 0.12 : 0, duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }} />
        <motion.path d={pathFrom([{ x: erpCardTrunkX, y: 12 }, { x: erpCardTrunkX, y: 80 }])} stroke="#D1D5DB" strokeWidth="1" initial={false} animate={{ pathLength: cardsVisible ? 1 : 0, opacity: cardsVisible ? 0.48 : 0 }} transition={{ delay: reduceMotion ? 0 : cardsVisible ? 0.2 : 0, duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }} />
        <motion.path d={pathFrom([{ x: erpIconTrunkX, y: erpHub.y }, erpIntake, erpHub])} stroke="#B8C0CC" strokeWidth="1.2" initial={false} animate={{ pathLength: iconsVisible || cardsVisible ? 1 : 0, opacity: iconsVisible || cardsVisible ? 0.8 : 0 }} transition={{ delay: reduceMotion ? 0 : 0.15, duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }} />
        {connectionIcons.map((integration, index) => <motion.path key={`icon-path-${integration.id}`} d={pathFrom(integrationRoute(integration))} stroke="#CBD5E1" strokeWidth="0.9" initial={false} animate={{ pathLength: iconsVisible ? 1 : 0, opacity: iconsVisible ? 0.48 : 0 }} transition={{ delay: reduceMotion ? 0 : iconsVisible ? 0.16 + index * 0.045 : 0, duration: reduceMotion ? 0 : 0.48, ease: "easeOut" }} />)}
        {carouselCategoryCards.map((source, index) => <motion.path key={`category-path-${source.id}`} d={pathFrom(categoryRoute(source))} stroke="#CBD5E1" strokeWidth="1" initial={false} animate={{ pathLength: cardsVisible ? 1 : 0, opacity: cardsVisible ? 0.58 : 0 }} transition={{ delay: reduceMotion ? 0 : cardsVisible ? 0.22 + index * 0.28 : 0, duration: reduceMotion ? 0 : 0.62, ease: "easeOut" }} />)}
        {connectionIcons.map((integration, index) => {
          const route = integrationRoute(integration).map(percentPoint);
          return <motion.circle key={`icon-pulse-${integration.id}`} r="3" fill={index % 3 === 0 ? "#548775" : "#7C97A4"} initial={{ opacity: 0 }} animate={reduceMotion || !iconsVisible ? { opacity: 0 } : { cx: route.map((point) => point.x), cy: route.map((point) => point.y), opacity: [0, 1, 1, 0] }} transition={{ duration: 5.8, delay: integration.delay + 0.8, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }} />;
        })}
        {carouselCategoryCards.map((source, index) => {
          const route = categoryRoute(source).map(percentPoint);
          return <motion.circle key={`card-pulse-${source.id}`} r="3.2" fill={index === 2 ? "#548775" : "#7C97A4"} initial={{ opacity: 0 }} animate={reduceMotion || !cardsVisible ? { opacity: 0 } : { cx: route.map((point) => point.x), cy: route.map((point) => point.y), opacity: [0, 1, 1, 0] }} transition={{ duration: 5.4, delay: source.delay + 1, repeat: Infinity, repeatDelay: 1.7, ease: "easeInOut" }} />;
        })}
        <motion.circle cx={erpIconTrunkX * 10} cy={erpHub.y * 6.4} r="3.5" fill="white" stroke="#B8C0CC" strokeWidth="1" animate={{ opacity: iconsVisible ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.35 }} />
        <motion.circle cx={erpCardTrunkX * 10} cy={erpHub.y * 6.4} r="3.5" fill="white" stroke="#B8C0CC" strokeWidth="1" animate={{ opacity: cardsVisible ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.35 }} />
        <circle cx={erpIntake.x * 10} cy={erpIntake.y * 6.4} r="4" fill="white" stroke="#9CA3AF" strokeWidth="1" />
      </svg>

        {connectionIcons.map((integration, index) => {
          const Icon = integration.icon === "edi" ? FileInput : Truck;
          return (
          <div key={integration.id} className="absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${integration.x}%`, top: `${integration.y}%` }} title={integration.name} aria-label={integration.name}>
            <motion.div initial={false} animate={{ opacity: iconsVisible ? 1 : 0, scale: iconsVisible ? 1 : 0.92 }} transition={{ delay: reduceMotion ? 0 : iconsVisible ? 0.18 + index * 0.055 : index * 0.018, duration: reduceMotion ? 0 : iconsVisible ? 0.48 : 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E3E8E9] bg-white/95 shadow-[0_4px_12px_rgba(24,32,38,0.055)] sm:h-10 sm:w-10 sm:rounded-xl">
              {integration.src ? <img src={integration.src} alt={integration.name} className="h-[62%] w-[62%] object-contain" /> : <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${integration.icon === "edi" ? "text-[#0F9F9A]" : "text-[#D97706]"}`} strokeWidth={1.7} aria-hidden="true" />}
            </motion.div>
          </div>
        );
      })}

      <div className="absolute z-50 -translate-x-1/2 -translate-y-1/2" style={{ left: `${erpHub.x}%`, top: `${erpHub.y}%` }}>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} transition={{ opacity: { duration: reduceMotion ? 0 : 0.65 }, scale: { duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] } }}>
          <div className="relative flex h-[44px] w-[76px] items-center justify-center sm:h-[72px] sm:w-[154px]">
            <motion.span aria-hidden="true" className="absolute inset-0 rounded-xl bg-white/95 shadow-[0_6px_18px_rgba(24,32,38,0.07)] sm:rounded-2xl" style={{ transformOrigin: "left center" }} animate={{ scaleX: iconsVisible ? 2.05 : 1 }} transition={{ duration: reduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }} />
            <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-3">
              <img src="/logoimagetwo.png" alt="" className="h-5 w-[36px] object-contain sm:h-8 sm:w-[64px]" />
              <span className="font-lora text-[15px] tracking-[-0.04em] text-[#202B30] sm:text-[24px]">Margin</span>
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div className="absolute inset-0 z-30" animate={{ y: cardsScrolling ? "-68%" : "0%" }} transition={{ duration: reduceMotion ? 0 : phase === "scroll" ? 4.5 : 0.65, ease: phase === "scroll" ? [0.35, 0.02, 0.65, 1] : [0.22, 1, 0.36, 1] }}>
        {carouselCategoryCards.map((source, index) => <SourceCard key={source.id} source={source} reduceMotion={reduceMotion} showLogos={false} visible={cardsVisible} revealDelay={0.15 + index * 0.34} staged />)}
      </motion.div>
      </motion.div>
    </div>
  );
}

export function OrchestrationDiagram({ className }: { className: string }) {
  const reduceMotion = useReducedMotion() ?? false;
  const trunkX = 42;

  return (
    <div className={`relative mx-auto ${className} w-full max-w-6xl`} aria-label="Five source categories connect to the Margin platform hub">
      <div className="absolute right-[4%] top-[2%] z-10 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#899497] sm:right-[6%] sm:top-[1%]">Platform Sources</div>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 640" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <motion.path d={pathFrom([{ x: trunkX, y: 12 }, { x: trunkX, y: 80 }])} stroke="#D1D5DB" strokeWidth="1" initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.58 }} transition={{ delay: reduceMotion ? 0 : 0.4, duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }} />
        <motion.path d={pathFrom([{ x: trunkX, y: 50 }, intakePoint, marginNode])} stroke="#B8C0CC" strokeWidth="1.2" initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.8 }} transition={{ delay: reduceMotion ? 0 : 0.65, duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }} />
        {sources.map((source) => <motion.path key={source.id} d={pathFrom(sourceRoute(source))} stroke="#CBD5E1" strokeWidth="1" initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.58 }} transition={{ delay: reduceMotion ? 0 : source.delay + 0.2, duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }} />)}
        {sources.map((source, index) => {
          const route = sourceRoute(source).map(percentPoint);
          return <motion.circle key={`pulse-${source.id}`} r="3.5" fill={index === 2 ? "#548775" : "#7C97A4"} initial={{ opacity: 0 }} animate={reduceMotion ? undefined : { cx: route.map((point) => point.x), cy: route.map((point) => point.y), opacity: [0, 1, 1, 0] }} transition={{ duration: 5.2, delay: source.delay + 1.1, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }} />;
        })}
        {Array.from(new Set([trunkX, ...sources.map((source) => source.laneX)])).map((x) => <circle key={x} cx={x * 10} cy={marginNode.y * 6.4} r="3.3" fill="white" stroke="#B8C0CC" strokeWidth="1" />)}
        <circle cx={intakePoint.x * 10} cy={intakePoint.y * 6.4} r="4" fill="white" stroke="#9CA3AF" strokeWidth="1" />
      </svg>

      <div className="absolute z-50 -translate-x-1/2 -translate-y-1/2" style={{ left: `${marginNode.x}%`, top: `${marginNode.y}%` }}>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: reduceMotion ? 1 : [1, 1, 1.07, 1] }} transition={{ opacity: { delay: reduceMotion ? 0 : 0.12, duration: 0.45 }, scale: { delay: reduceMotion ? 0 : 2.6, duration: 0.8 } }} className="flex h-[56px] w-[118px] items-center justify-center gap-1.5 rounded-2xl bg-white/90 shadow-[0_6px_18px_rgba(24,32,38,0.06)] sm:h-[72px] sm:w-[154px] sm:gap-3">
          <img src="/logoimagetwo.png" alt="" className="h-6 w-[48px] object-contain sm:h-8 sm:w-[64px]" />
          <span className="font-lora text-[19px] tracking-[-0.04em] text-[#202B30] sm:text-[24px]">Margin</span>
        </motion.div>
      </div>

      {sources.map((source) => <SourceCard key={source.id} source={source} reduceMotion={reduceMotion} />)}
    </div>
  );
}

export default function OrchestrationView() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <main className="min-h-screen overflow-hidden bg-white font-google-sans text-[#182026]">
      <div className="pointer-events-none fixed inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(rgba(156,163,175,0.32) 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6 lg:px-12">
        <header className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[-0.02em] text-[#303D41] transition-colors hover:text-[#245BFF]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3E3] bg-white"><ArrowDown className="h-3.5 w-3.5 rotate-90" /></span>
            Landing page
          </Link>
          <span className="rounded-full border border-[#DCE3E1] bg-white/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6D7B7E]">Orchestration concept</span>
        </header>

        <section className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-center py-5 sm:py-7" aria-labelledby="orchestration-title">
          <div className="mb-4 text-center sm:mb-5">
            <motion.h1 id="orchestration-title" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="font-lora text-[25px] font-normal leading-tight tracking-[-0.04em] text-[#202B30] sm:text-[32px]">
              Designed to work alongside your existing systems.
            </motion.h1>
          </div>

          <OrchestrationDiagram className="h-[min(720px,calc(100svh-210px))] min-h-[560px]" />

        </section>

      </div>
    </main>
  );
}
