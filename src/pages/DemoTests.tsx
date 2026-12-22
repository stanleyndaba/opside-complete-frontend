import { useLocation, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CheckSquare,
  ChevronLeft,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  FileOutput,
  FolderSearch,
  LayoutDashboard,
  ListChecks,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
  Store,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import DemoSceneOne, { SceneZeroIntroduction } from "./DemoSceneOne";
import DemoSceneTwo from "./DemoSceneTwo";
import DemoSceneThree from "./DemoSceneThree";
import DemoSceneFour from "./DemoSceneFour";
import DemoSceneFive from "./DemoSceneFive";
import DemoSceneSix from "./DemoSceneSix";
import DemoSceneSeven from "./DemoSceneSeven";
import DemoSceneEight from "./DemoSceneEight";
import DemoSceneNine from "./DemoSceneNine";
import DemoSceneTen from "./DemoSceneTen";
import { IntroductionScene } from "./QuestionScene";
import { DEMO_AUTO_PLAYBACK_ENABLED, DemoFlowProvider, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { DemoPlaybackProvider } from "@/components/demo/DemoPlaybackContext";
import { GmailHandoffInterlude } from "@/components/demo/GmailHandoffInterlude";
import { GmailHandoffTransition } from "@/components/demo/GmailHandoffTransition";
import { SlackHandoffInterlude } from "@/components/demo/SlackHandoffInterlude";
import { financeControlSlackContext, settlementReviewSlackContext } from "@/components/demo/SlackHandoffContexts";
import { ReportGenerationStage } from "@/components/report-generation";
import { ScaledDemoStage } from "@/components/landing/ScaledDemoStage";
import { DemoAddonScene } from "@/components/demo/DemoAddonScenes";
import { addonSceneLabels, type AddonSceneId } from "@/components/demo/DemoAddonSceneCatalog";

type SceneComponent = (props: { embedded?: boolean }) => ReactElement;
type SceneDefinition = { number: number; route: string; parent: string; component: SceneComponent };

type NavItem = {
  label: string;
  icon: LucideIcon;
  count?: number;
  scene?: number;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const sceneDefinitions: SceneDefinition[] = [
  { number: 1, route: "/demo-scene-one", parent: "Financial questions", component: DemoSceneOne },
  { number: 2, route: "/demo-scene-two", parent: "Review boundaries", component: DemoSceneTwo },
  { number: 3, route: "/demo-scene-three", parent: "Evidence lineage", component: DemoSceneThree },
  { number: 4, route: "/demo-scene-four", parent: "Financial states", component: DemoSceneFour },
  { number: 5, route: "/demo-scene-five", parent: "Position statements", component: DemoSceneFive },
  { number: 6, route: "/demo-scene-six", parent: "Ownership register", component: DemoSceneSix },
  { number: 7, route: "/demo-scene-seven", parent: "Ownership register", component: DemoSceneSeven },
  { number: 8, route: "/demo-scene-eight", parent: "Authority boundaries", component: DemoSceneEight },
  { number: 9, route: "/demo-scene-nine", parent: "Close records", component: DemoSceneNine },
  { number: 10, route: "/demo-scene-ten", parent: "Dispositions", component: DemoSceneTen },
];

const preIntroAddons: AddonSceneId[] = [];
const sceneAddons: Partial<Record<number, AddonSceneId[]>> = {
  1: ["activity-queue", "create-routine", "routine-plan", "all-routines", "implementing-routine"],
  3: ["proof-required", "evidence-required"],
  4: ["analysis-workspace"],
  5: ["audit-findings"],
  6: ["building-controls"],
  8: ["reconciled-outcome"],
  9: ["recovery-position"],
};

const sceneByNumber = Object.fromEntries(sceneDefinitions.map((scene) => [scene.number, scene])) as Record<number, SceneDefinition>;

const navigationGroups: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { label: "Close exceptions", icon: LayoutDashboard, scene: 1 },
      { label: "Financial questions", icon: ClipboardList, scene: 1 },
    ],
  },
  {
    label: "Investigation",
    items: [
      { label: "Review boundaries", icon: FolderSearch, scene: 2 },
      { label: "Evidence lineage", icon: FileCheck2, scene: 3 },
      { label: "Financial states", icon: CheckSquare, scene: 4 },
    ],
  },
  {
    label: "Position",
    items: [{ label: "Position statements", icon: Activity, scene: 5 }],
  },
  {
    label: "Follow-through",
    items: [
      { label: "Ownership register", icon: ListChecks, scene: 6 },
      { label: "Authority boundaries", icon: ShieldCheck, count: 3, scene: 8 },
      { label: "Reconciliation status", icon: CheckSquare },
    ],
  },
  {
    label: "Record",
    items: [
      { label: "Close records", icon: FileOutput, scene: 9 },
      { label: "Dispositions", icon: Activity, scene: 10 },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "People and permissions", icon: UsersRound },
      { label: "Accounts and marketplaces", icon: Store },
      { label: "Workspace settings", icon: Settings2 },
    ],
  },
];

const viewMap: Record<string, NavItem[]> = {
  "Financial questions": [
    { label: "Financial question", icon: Activity, scene: 1 },
  ],
  "Review boundaries": [
    { label: "Review boundary", icon: Activity, scene: 2 },
  ],
  "Evidence lineage": [
    { label: "Evidence lineage", icon: Activity, scene: 3 },
  ],
  "Financial states": [
    { label: "Financial state classification", icon: Activity, scene: 4 },
  ],
  "Position statements": [
    { label: "Position statement", icon: Activity, scene: 5 },
  ],
  "Ownership register": [
    { label: "Action register", icon: Activity, scene: 6 },
    { label: "Operating handoff", icon: Activity, scene: 7 },
  ],
  "Authority boundaries": [
    { label: "Authority boundary", icon: Activity, scene: 8 },
  ],
  "Close records": [
    { label: "Close record", icon: Activity, scene: 9 },
  ],
  Dispositions: [
    { label: "Disposition", icon: Activity, scene: 10 },
  ],
};

type DemoTestsWorkspaceItem = { label: string; icon: LucideIcon };

function SidebarItem({ item, active, onClick, nested = false }: { item: NavItem; active?: boolean; onClick: () => void; nested?: boolean }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-2.5 rounded-[9px] px-3 py-2 text-left transition-colors sm:py-2.5 ${nested ? "pl-9" : ""} ${active ? "bg-[#efefef] text-[#25292a]" : "text-[#525455] hover:bg-[#f5f5f5]"}`}
    >
      <Icon className={`h-[17px] w-[17px] shrink-0 stroke-[1.8] ${active ? "text-[#25292a]" : "text-[#1c1d1e]"}`} />
      <span className="min-w-0 flex-1 truncate text-[12px] font-medium tracking-[-0.02em] sm:text-[14px] [@media(max-width:639px)]:hidden">{item.label}</span>
      {item.count !== undefined && <span className="text-[11px] font-normal text-[#969797] sm:text-[13px] [@media(max-width:639px)]:hidden">{item.count}</span>}
    </button>
  );
}

function SidebarGroup({ group, currentActive, onSelect }: { group: NavGroup; currentActive: string; onSelect: (item: NavItem) => void }) {
  return (
    <nav aria-label={`${group.label} navigation`} className="space-y-1">
      <p className="mb-2 px-3 text-[10px] font-semibold text-[#a0a1a1] [@media(max-width:639px)]:hidden">{group.label}</p>
      {group.items.map((item) => <SidebarItem key={item.label} item={item} active={currentActive === item.label} onClick={() => onSelect(item)} />)}
    </nav>
  );
}

function PresentationController({ sceneNumber, blocked = false }: { sceneNumber: number; blocked?: boolean }) {
  const flow = useDemoFlow();
  const started = useRef(false);

  useEffect(() => {
    if (!DEMO_AUTO_PLAYBACK_ENABLED) return;
    if (started.current) return;
    started.current = true;
    const timer = window.setTimeout(flow.startPresentation, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}

export function DemoTestsShell({ children, embedded = false, contentOnly = false, workspaceItems = [], activeWorkspace, onWorkspaceChange, sceneNumber, handoffLabel, stageLabel }: { children?: ReactNode; embedded?: boolean; contentOnly?: boolean; workspaceItems?: DemoTestsWorkspaceItem[]; activeWorkspace?: string; onWorkspaceChange?: (label: string) => void; sceneNumber?: number; handoffLabel?: string; stageLabel?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const flow = useDemoFlow();
  const [active, setActive] = useState("Close exceptions");
  const currentScene = sceneNumber ? sceneByNumber[sceneNumber] : undefined;
  const currentActive = activeWorkspace ?? currentScene?.parent ?? active;
  const activeViews = viewMap[currentActive] ?? [];
  const flatScene = sceneNumber === 1 || sceneNumber === 2 || sceneNumber === 3;

  const selectItem = (item: NavItem) => {
    setActive(item.label);
    onWorkspaceChange?.(item.label);
    if (!item.scene || embedded) return;
    if (!flow.canEnterScene(item.scene)) return;
    const nextRoute = `/demo-tests?scene=${item.scene}`;
    if (location.pathname === "/demo-tests" && location.search === `?scene=${item.scene}`) return;
    navigate(nextRoute);
  };

  return (
    <main className={`${contentOnly ? "h-full min-h-0 w-full p-0" : embedded ? "h-full min-h-0 w-full p-0" : "min-h-screen px-3 py-3 sm:px-6 sm:py-6 lg:px-10 lg:py-10"} overflow-x-hidden bg-white text-[#18191a]`}>
      <section className={`${contentOnly ? "h-full min-h-0 max-w-none rounded-none border-0 shadow-none" : embedded ? "h-full min-h-0 max-w-none rounded-[14px] border border-[#e1e1e1] shadow-[0_12px_36px_rgba(15,34,39,0.08)]" : "min-h-[calc(100vh-0.75rem)] max-w-[1420px] rounded-[16px] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-1.5rem)] lg:min-h-[calc(100vh-2.5rem)]"} mx-auto flex w-full overflow-hidden ${flatScene ? "bg-white" : "bg-[#fafafa]"}`}>
        {!contentOnly && <aside className={`${embedded ? "flex w-[72px] min-w-[72px] px-1.5 py-3 sm:w-[184px] sm:min-w-[184px] sm:px-3 sm:py-4" : "flex w-[210px] min-w-[210px] px-3 py-5 sm:w-[240px] sm:min-w-[240px] sm:px-4 sm:py-6 [@media(max-width:639px)]:w-[72px] [@media(max-width:639px)]:min-w-[72px] [@media(max-width:639px)]:px-1.5 [@media(max-width:639px)]:py-3"} max-h-full shrink-0 flex-col overflow-y-auto border-r border-[#e1e1e1] bg-white`}>
          <div className="mb-7 px-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white">
                <img src="/logoimagetwo.png" alt="Margin" className="h-5 w-auto object-contain" />
              </div>
              <p className="brand-wordmark truncate text-[16px] font-bold text-[#18191a]">Margin</p>
            </div>
            <p className="mt-1 truncate text-[10px] text-[#969797] [@media(max-width:639px)]:hidden">Financial control workspace</p>
          </div>

          <div className="space-y-6">
            {navigationGroups.map((group) => <SidebarGroup key={group.label} group={group} currentActive={currentActive} onSelect={selectItem} />)}

            {workspaceItems.length > 0 && (
              <nav aria-label="Additional workspace navigation" className="space-y-1 border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold text-[#a0a1a1] [@media(max-width:639px)]:hidden">Workspace views</p>
                {workspaceItems.map(({ label, icon: Icon }) => <SidebarItem key={label} item={{ label, icon: Icon }} active={currentActive === label} onClick={() => selectItem({ label, icon: Icon })} />)}
              </nav>
            )}

            {activeViews.length > 0 && (
              <nav aria-label={`${currentActive} views`} className="border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold text-[#a0a1a1] [@media(max-width:639px)]:hidden">Current scene</p>
                <div className="space-y-1">
                  {activeViews.map((item) => <SidebarItem key={item.label} item={item} nested active={item.scene === sceneNumber} onClick={() => selectItem(item)} />)}
                </div>
              </nav>
            )}
          </div>

          <div className="mt-auto border-t border-[#ececec] px-3 pt-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25292a] text-[10px] font-semibold text-white">M</span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[#25292a]">Margin team</p>
                <p className="truncate text-[10px] text-[#969797]">Avenrow Commerce Group</p>
              </div>
            </div>
          </div>
        </aside>}

        <section className={`${contentOnly ? "h-full px-0 py-0" : embedded ? "h-full px-3 py-3 md:px-5 md:py-4" : "px-3 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10"} min-w-0 flex-1 overflow-y-auto ${flatScene ? "bg-white" : "bg-[#fbfbfb]"}`}>
          {!contentOnly && <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button type="button" className="hidden min-w-0 shrink-0 items-center gap-1 rounded-[8px] border border-[#dedede] bg-white px-2.5 py-2 text-left text-[11px] font-medium text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4] md:flex" aria-label="Switch workspace">
                <span className="max-w-[150px] truncate">Avenrow Commerce Group / Amazon US</span>
                <ChevronDown className="h-3 w-3 shrink-0 text-[#77797a]" />
              </button>
              <div className="relative min-w-0 max-w-[610px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.7] text-[#656767]" />
                <input placeholder="Search financial questions, records, positions, actions…" aria-label="Search Margin" className="h-[42px] w-full rounded-[20px] border-0 bg-[#f0f0f0] pl-10 pr-3 text-[12px] text-[#1e2021] outline-none placeholder:text-[#7d7e7f] focus:ring-2 focus:ring-[#ccd0d0] sm:text-[15px]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => selectItem({ label: "Approvals", icon: ShieldCheck, scene: 7 })} className="relative flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4]" aria-label="Notifications">
                <Mail className="h-4 w-4" strokeWidth={1.9} />
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#245BFF] px-1 text-[8px] font-semibold text-white">3</span>
              </button>
              <button type="button" aria-label="Workspace menu" className="hidden h-8 items-center gap-1.5 rounded-full bg-[#25292a] px-2 text-white sm:flex"><UserRound className="h-4 w-4" /><ChevronDown className="h-3 w-3" /></button>
              {!embedded && <div className="hidden items-center gap-2 rounded-[8px] border border-[#dedede] bg-white px-2.5 py-1.5 text-[10px] text-[#686a6b] sm:flex"><span className={`h-1.5 w-1.5 rounded-full ${handoffLabel ? "bg-[#7B4B86]" : stageLabel ? "bg-[#0B74DE]" : flow.playback.status === "playing" ? "bg-[#4A7D5A]" : "bg-[#A0A1A1]"}`} />{handoffLabel ?? stageLabel ?? `Scene ${sceneNumber ?? flow.playback.activeScene} of 10`}<button type="button" onClick={() => flow.playback.status === "complete" ? window.location.assign("/demo-tests?scene=1") : flow.playback.status === "paused" ? flow.resumePresentation() : flow.pausePresentation()} className="font-semibold text-[#315F89]">{flow.playback.status === "paused" ? "Resume" : flow.playback.status === "complete" ? "Replay" : "Pause"}</button></div>}
            </div>
          </div>}

          <div className={`${contentOnly ? "mt-0 min-h-0" : embedded ? "mt-3 min-h-0" : "mt-7 min-h-[calc(100vh-150px)] sm:mt-9"} overflow-hidden`}>
            <div className={embedded ? "demo-scene-stage h-full min-h-0" : undefined}>
              {children}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

function ExternalHandoffShell({ children }: { children: ReactNode }) {
  return <main className="flex min-h-screen w-full items-center justify-center overflow-auto bg-transparent text-[#18191a]"><div className="mx-auto flex h-[calc(100vh-3.5rem)] min-h-[520px] w-[calc(100%-1.5rem)] max-w-[1420px] items-center justify-center sm:h-[calc(100vh-4rem)] sm:w-[calc(100%-3rem)] lg:h-[calc(100vh-5rem)] lg:w-[calc(100%-5rem)]"><div className="flex h-full w-full min-w-0 items-center justify-center">{children}</div></div></main>;
}

function DemoControlBar({ sceneNumber, label, canProgress, paused, onProgress, onReplay, onPrevious, onPauseToggle }: { sceneNumber: number; label: string; canProgress: boolean; paused: boolean; onProgress: () => void; onReplay: () => void; onPrevious: () => void; onPauseToggle: () => void }) {
  return <div className="pointer-events-none absolute inset-x-0 top-0 z-[100] flex justify-center px-3 pt-2 font-google-sans">
    <div className="pointer-events-auto flex w-full max-w-[720px] items-center justify-between gap-3 rounded-[9px] border border-[#D9DDDF] bg-white/95 px-3 py-2 shadow-[0_5px_18px_rgba(24,32,38,0.1)] backdrop-blur-sm sm:px-4">
      <div className="min-w-0"><p className="truncate text-[10px] font-semibold text-[#8A9296]">Scene {sceneNumber} of 10</p><p className="truncate text-[11px] font-medium text-[#313638]">{label}</p></div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button type="button" onClick={onPrevious} disabled={sceneNumber <= 1} className="inline-flex h-8 items-center gap-1 rounded-[6px] border border-[#D9DDDF] bg-white px-2.5 text-[10px] font-semibold text-[#596164] transition hover:border-[#9DA5A8] disabled:cursor-not-allowed disabled:opacity-35" aria-label="Previous scene"><ChevronLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Prev scene</span></button>
        <button type="button" onClick={onReplay} className="inline-flex h-8 items-center gap-1 rounded-[6px] border border-[#D9DDDF] bg-white px-2.5 text-[10px] font-semibold text-[#596164] transition hover:border-[#9DA5A8]" aria-label="Replay scene"><RotateCcw className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Replay scene</span></button>
        <button type="button" onClick={onPauseToggle} className="inline-flex h-8 items-center gap-1 rounded-[6px] border border-[#D9DDDF] bg-white px-2.5 text-[10px] font-semibold text-[#596164] transition hover:border-[#9DA5A8]" aria-label={paused ? "Resume demo" : "Pause demo"}>{paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />} <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span></button>
        <button type="button" onClick={onProgress} disabled={!canProgress} className="inline-flex h-8 items-center gap-1 rounded-[6px] bg-[#18191A] px-3 text-[10px] font-semibold text-white transition hover:bg-[#303233] disabled:cursor-not-allowed disabled:opacity-40" aria-label="Progress demo"><span>Progress</span><Play className="h-3.5 w-3.5 fill-current" /></button>
      </div>
    </div>
  </div>;
}

const demoStatements: Record<number, { first: string; second: string }> = {
  1: { first: "The number is visible.", second: "The explanation is not." },
  2: { first: "The records exist.", second: "The answer is spread across them." },
  3: { first: "Finance should not have to rebuild the trail every time.", second: "The investigation needs a defined path." },
  4: { first: "A reported recovery is not a close-ready position.", second: "The underlying records have to prove what happened." },
  5: { first: "What the records support becomes clear.", second: "What remains open receives an owner." },
  6: { first: "The next action is defined.", second: "Decision authority stays with Finance." },
  7: { first: "The work leaves the inbox and spreadsheet.", second: "The position becomes visible to the people responsible for it." },
  8: { first: "The close does not need another status update.", second: "It needs an answer the records can support." },
  9: { first: "Know what happened.", second: "Know what remains." },
  10: { first: "Know what to do next.", second: "With the position still intact." },
};

function DemoStatementScreen({ statement, opening = false, closing = false, betweenScene = false, autoAdvance, onContinue }: { statement: string; opening?: boolean; closing?: boolean; betweenScene?: boolean; autoAdvance: boolean; onContinue: () => void }) {
  const reduceMotion = useReducedMotion();
  const fullStatement = betweenScene
    ? `${demoStatements[Number(statement)].first} ${demoStatements[Number(statement)].second}`
    : opening
      ? "The number is already in the report. The work of proving it is still yours."
      : statement;
  const [typedStatement, setTypedStatement] = useState(reduceMotion ? fullStatement : "");

  useEffect(() => {
    if (reduceMotion) {
      setTypedStatement(fullStatement);
      return;
    }

    let index = 0;
    setTypedStatement("");
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedStatement(fullStatement.slice(0, index));
      if (index >= fullStatement.length) window.clearInterval(typingTimer);
    }, 34);

    return () => window.clearInterval(typingTimer);
  }, [fullStatement, reduceMotion]);

  useEffect(() => {
    if (!autoAdvance || typedStatement.length < fullStatement.length) return;
    const timer = window.setTimeout(onContinue, 900);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, fullStatement.length, onContinue, typedStatement.length]);

  const statementComplete = typedStatement.length >= fullStatement.length;

  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent px-6 py-10 font-google-sans text-[#182026] sm:px-10">
      <motion.section
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -28 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[820px] text-center"
        aria-label={closing ? "Demo closing statement" : opening ? "Demo opening statement" : "Demo scene statement"}
      >
        <h1 className="max-w-[760px] text-[30px] font-[550] leading-[1.08] tracking-[-0.045em] text-[#18191A] sm:text-[48px] md:text-[58px]">
          {typedStatement}{typedStatement.length < fullStatement.length ? <span aria-hidden="true" className="ml-1 inline-block h-[1.05em] w-px translate-y-[0.12em] bg-[#18191A]" /> : null}
        </h1>
        {!autoAdvance && !closing && statementComplete ? (
          <button type="button" onClick={onContinue} className="mt-9 inline-flex items-center rounded-[7px] bg-[#182026] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#303A42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182026]/30 focus-visible:ring-offset-2">
            Continue to scene
          </button>
        ) : null}
      </motion.section>
    </main>
  );
}

function DemoTestsFlow() {
  const location = useLocation();
  const navigate = useNavigate();
  const flow = useDemoFlow();
  const [completedHandoff, setCompletedHandoff] = useState<"finance" | "approval" | null>(null);
  const [completedGmailHandoff, setCompletedGmailHandoff] = useState(false);
  const [completedEvidenceSource, setCompletedEvidenceSource] = useState(false);
  const [introductionComplete, setIntroductionComplete] = useState(false);
  const [openingStatementComplete, setOpeningStatementComplete] = useState(false);
  const [statementComplete, setStatementComplete] = useState(false);
  const [sceneNineInterludeComplete, setSceneNineInterludeComplete] = useState(false);
  const [requestedInvestigationBasis, setRequestedInvestigationBasis] = useState(false);
  const [requestedErpSystemsBeforeBasis, setRequestedErpSystemsBeforeBasis] = useState(false);
  const [returnToQuestionDetail, setReturnToQuestionDetail] = useState(false);
  const [addonProgress, setAddonProgress] = useState<Record<string, number>>({});
  const sceneZeroProgress = useRef<() => void>(() => undefined);
  const advanceToInvestigationBasis = useCallback(() => {
    setRequestedErpSystemsBeforeBasis(false);
    setRequestedInvestigationBasis(true);
  }, []);
  const queryScene = Number(new URLSearchParams(location.search).get("scene"));
  const requestedScene = queryScene >= 1 && queryScene <= sceneDefinitions.length ? queryScene : flow.currentScene;
  const presentationActive = flow.playback.mode === "presentation" && flow.playback.status !== "idle";
  const sceneNumber = presentationActive ? flow.currentScene : (flow.canEnterScene(requestedScene) ? requestedScene : flow.currentScene);
  const Scene = sceneByNumber[sceneNumber].component;
  const sceneWorkspaceLabel = viewMap[sceneByNumber[sceneNumber].parent]?.find((item) => item.scene === sceneNumber)?.label ?? sceneByNumber[sceneNumber].parent;
  const showClosingStatement = flow.playback.status === "complete";
  const showOpeningStatement = sceneNumber === 1 && !openingStatementComplete;
  const showIntroduction = sceneNumber === 1 && !introductionComplete;
  const showStatement = !showClosingStatement && !showOpeningStatement && !statementComplete && (sceneNumber !== 1 || introductionComplete);
  const showSceneNineInterlude = sceneNumber === 9 && statementComplete && !sceneNineInterludeComplete;
  // These communication bridges are part of the live guided path, not autoplay-only overlays.
  // Each sits at the point where the corresponding business coordination actually occurs:
  // Gmail before boundary setting, Gmail during evidence clarification, Slack at ownership,
  // and Slack immediately before the approval boundary.
  const showGmailHandoff = sceneNumber === 2 && !completedGmailHandoff;
  const showGmailEvidence = sceneNumber === 3 && !completedEvidenceSource;
  const showFinanceHandoff = sceneNumber === 6 && completedHandoff !== "finance";
  const showApprovalHandoff = sceneNumber === 7 && completedHandoff !== "approval";
  const addonSlot = sceneNumber === 1 && openingStatementComplete && !introductionComplete
    ? "pre-intro"
    : sceneNumber === 1 && introductionComplete && statementComplete
      ? "scene-1"
      : statementComplete && !showStatement
        ? `scene-${sceneNumber}`
        : null;
  const addonQueue = addonSlot === "pre-intro" ? preIntroAddons : sceneAddons[sceneNumber] ?? [];
  const currentAddonIndex = addonSlot ? addonProgress[addonSlot] ?? 0 : 0;
  const activeAddon = addonSlot && currentAddonIndex < addonQueue.length ? addonQueue[currentAddonIndex] : null;
  const advanceAddon = useCallback(() => {
    if (!addonSlot) return;
    const index = addonProgress[addonSlot] ?? 0;
    if (addonSlot === "scene-1" && index >= addonQueue.length - 1) {
      flow.commitScene(sceneNumber);
      navigate(`/demo-tests?scene=${sceneNumber + 1}`);
      return;
    }
    setAddonProgress((current) => ({ ...current, [addonSlot]: (current[addonSlot] ?? 0) + 1 }));
  }, [addonProgress, addonQueue.length, addonSlot, flow, navigate, sceneNumber]);
  const displayMode = showClosingStatement ? "closing-statement" : requestedErpSystemsBeforeBasis ? "addon-erp-systems-before-basis" : requestedInvestigationBasis ? "addon-investigation-basis-manual" : activeAddon ? `addon-${addonSlot}-${activeAddon}` : showStatement ? `statement-${sceneNumber}` : showSceneNineInterlude ? "scene-nine-report-generation" : showIntroduction ? "introduction" : showGmailHandoff ? "gmail-handoff" : showGmailEvidence ? "gmail-evidence" : showFinanceHandoff ? "finance-handoff" : showApprovalHandoff ? "slack-approval" : `margin-scene-${sceneNumber}`;
  const controlLabel = showClosingStatement ? "Closing statement" : requestedErpSystemsBeforeBasis ? "Add-on · ERP systems" : requestedInvestigationBasis ? "Add-on · Investigation basis" : activeAddon ? `Add-on · ${addonSceneLabels[activeAddon]}` : showOpeningStatement ? "Opening statement" : showStatement ? `Between-scene statement` : showSceneNineInterlude ? "Preparing the close record" : showIntroduction ? "Introduction · Scene 0" : showGmailHandoff ? "Gmail inbox" : showGmailEvidence ? "Gmail evidence" : showFinanceHandoff ? "Slack handoff" : showApprovalHandoff ? "Slack approval" : `Scene ${sceneNumber} · ${sceneWorkspaceLabel}`;

  const progress = () => {
    if (requestedInvestigationBasis) return;
    if (requestedErpSystemsBeforeBasis) {
      advanceToInvestigationBasis();
      return;
    }
    if (activeAddon) {
      advanceAddon();
      return;
    }
    if (showOpeningStatement) {
      setOpeningStatementComplete(true);
      return;
    }
    if (showStatement) {
      setStatementComplete(true);
      return;
    }
    if (showIntroduction) {
      sceneZeroProgress.current();
      return;
    }
    if (showGmailHandoff) {
      setCompletedGmailHandoff(true);
      return;
    }
    if (showGmailEvidence) {
      setCompletedEvidenceSource(true);
      return;
    }
    if (showFinanceHandoff) {
      setCompletedHandoff("finance");
      return;
    }
    if (showApprovalHandoff) {
      setCompletedHandoff("approval");
      return;
    }
    if (showClosingStatement) return;
    if (sceneNumber >= 10) {
      flow.completePresentation();
      return;
    }
    flow.commitScene(sceneNumber);
    navigate(`/demo-tests?scene=${sceneNumber + 1}`);
  };

  const replay = () => window.location.reload();
  const pauseToggle = () => {
    if (flow.playback.status === "paused") flow.resumePresentation();
    else if (flow.playback.status === "playing") flow.pausePresentation();
  };
  const previous = () => {
    if (sceneNumber > 1) navigate(`/demo-tests?scene=${sceneNumber - 1}`);
  };

  useEffect(() => {
    const expectedSearch = `?scene=${sceneNumber}`;
    if (location.pathname === "/demo-tests" && location.search !== expectedSearch) {
      navigate(`/demo-tests${expectedSearch}`, { replace: true });
    }
  }, [location.pathname, location.search, navigate, sceneNumber]);

  useEffect(() => {
    if (sceneNumber === 1) {
      setCompletedHandoff(null);
      setCompletedGmailHandoff(false);
      setCompletedEvidenceSource(false);
      setOpeningStatementComplete(false);
      setRequestedInvestigationBasis(false);
      setRequestedErpSystemsBeforeBasis(false);
      setReturnToQuestionDetail(false);
    }
    if (sceneNumber === 2) setCompletedGmailHandoff(false);
    if (sceneNumber === 3) setCompletedEvidenceSource(false);
    if (sceneNumber === 6) setCompletedHandoff((current) => current === "finance" ? null : current);
    if (sceneNumber === 7) setCompletedHandoff((current) => current === "approval" ? null : current);
    if (sceneNumber === 9) setSceneNineInterludeComplete(false);
    setStatementComplete(false);
  }, [sceneNumber]);

  useEffect(() => {
    if (flow.playback.status === "complete") {
      setIntroductionComplete(false);
      setCompletedGmailHandoff(false);
      setOpeningStatementComplete(false);
      setStatementComplete(false);
    }
  }, [flow.playback.status]);

  return (
    <div className="relative min-h-screen w-full bg-white">
      <PresentationController sceneNumber={sceneNumber} blocked={Boolean(activeAddon) || requestedErpSystemsBeforeBasis || requestedInvestigationBasis || showOpeningStatement || showStatement || showClosingStatement || showIntroduction || showGmailHandoff || showGmailEvidence || showFinanceHandoff || showApprovalHandoff} />
      <DemoControlBar sceneNumber={sceneNumber} label={controlLabel} canProgress={!requestedInvestigationBasis && !showClosingStatement && (!showSceneNineInterlude || Boolean(activeAddon))} paused={flow.playback.status === "paused"} onProgress={progress} onReplay={replay} onPrevious={previous} onPauseToggle={pauseToggle} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={displayMode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {requestedErpSystemsBeforeBasis ? <DemoAddonScene id="erp-systems" onComplete={advanceToInvestigationBasis} /> : requestedInvestigationBasis ? <DemoTestsShell embedded sceneNumber={1} activeWorkspace="Financial questions" stageLabel="Investigation basis"><DemoAddonScene id="investigation-basis" onComplete={() => setRequestedInvestigationBasis(false)} /></DemoTestsShell> : showClosingStatement ? <DemoStatementScreen closing statement="Know what counts. Know what remains. Know what to do." autoAdvance={false} onContinue={() => undefined} /> : showOpeningStatement ? <DemoStatementScreen opening statement="Recovered in the provider’s report. Unproven in Finance’s books." autoAdvance={false} onContinue={() => setOpeningStatementComplete(true)} /> : showStatement ? <DemoStatementScreen statement={String(sceneNumber)} betweenScene autoAdvance={DEMO_AUTO_PLAYBACK_ENABLED && sceneNumber <= 2} onContinue={() => setStatementComplete(true)} /> : activeAddon ? <DemoAddonScene id={activeAddon} onComplete={advanceAddon} /> : showSceneNineInterlude ? <ReportGenerationStage onComplete={() => setSceneNineInterludeComplete(true)} /> : showIntroduction ? <DemoTestsShell sceneNumber={sceneNumber} activeWorkspace="Close exceptions" stageLabel="Scene 0 · Introduction"><SceneZeroIntroduction onInvestigate={() => { setIntroductionComplete(true); setReturnToQuestionDetail(false); }} onGetInvestigationBasis={() => { setReturnToQuestionDetail(true); setRequestedErpSystemsBeforeBasis(true); }} startInDetail={returnToQuestionDetail} registerProgress={(handler) => { sceneZeroProgress.current = handler; }} /></DemoTestsShell> : showGmailHandoff ? <ExternalHandoffShell><GmailHandoffTransition playing={flow.playback.status === "playing"} onComplete={() => undefined} /></ExternalHandoffShell> : showGmailEvidence ? <ExternalHandoffShell><GmailHandoffInterlude playing={flow.playback.status === "playing"} onComplete={() => undefined} /></ExternalHandoffShell> : showFinanceHandoff ? <ExternalHandoffShell><SlackHandoffInterlude context={financeControlSlackContext} label="Operational handoff" detail="Margin assigns the work; Slack shows that ownership reaches the operating team." playing={flow.playback.status === "playing"} onComplete={() => undefined} /></ExternalHandoffShell> : showApprovalHandoff ? <ExternalHandoffShell><SlackHandoffInterlude context={settlementReviewSlackContext} label="Customer approval recorded" detail="Margin prepares the action; Slack shows customer authority approving the defined boundary." playing={flow.playback.status === "playing"} onComplete={() => undefined} /></ExternalHandoffShell> : <DemoTestsShell sceneNumber={sceneNumber}><Scene embedded /></DemoTestsShell>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function DemoTests() {
  return (
      <ScaledDemoStage designWidth={1420} designHeight={900}>
        <div className="demo-tests-google-sans h-full w-full">
          <DemoFlowProvider><DemoPlaybackProvider><DemoTestsFlow /></DemoPlaybackProvider></DemoFlowProvider>
        </div>
      </ScaledDemoStage>
  );
}
