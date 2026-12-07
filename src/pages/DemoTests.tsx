import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Bell,
  CheckSquare,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FileOutput,
  FolderSearch,
  LayoutDashboard,
  ListChecks,
  Search,
  Settings2,
  ShieldCheck,
  Store,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import DemoSceneOne from "./DemoSceneOne";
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
import { DemoFlowProvider, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { demoPlaybackScripts, DemoPlaybackProvider, useDemoPlaybackRegistry } from "@/components/demo/DemoPlaybackContext";
import { GmailHandoffInterlude } from "@/components/demo/GmailHandoffInterlude";
import { GmailHandoffTransition } from "@/components/demo/GmailHandoffTransition";
import { SlackHandoffInterlude } from "@/components/demo/SlackHandoffInterlude";
import { financeControlSlackContext, settlementReviewSlackContext } from "@/components/demo/SlackHandoffContexts";
import { QueryStage } from "./DuplicatePipelinePreview";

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
  { number: 2, route: "/demo-scene-two", parent: "Reviews", component: DemoSceneTwo },
  { number: 3, route: "/demo-scene-three", parent: "Evidence", component: DemoSceneThree },
  { number: 4, route: "/demo-scene-four", parent: "Financial positions", component: DemoSceneFour },
  { number: 5, route: "/demo-scene-five", parent: "Financial positions", component: DemoSceneFive },
  { number: 6, route: "/demo-scene-six", parent: "Actions", component: DemoSceneSix },
  { number: 7, route: "/demo-scene-seven", parent: "Approvals", component: DemoSceneSeven },
  { number: 8, route: "/demo-scene-eight", parent: "Evidence", component: DemoSceneEight },
  { number: 9, route: "/demo-scene-nine", parent: "Reports", component: DemoSceneNine },
  { number: 10, route: "/demo-scene-ten", parent: "Overview", component: DemoSceneTen },
];

const sceneByNumber = Object.fromEntries(sceneDefinitions.map((scene) => [scene.number, scene])) as Record<number, SceneDefinition>;

const navigationGroups: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", icon: LayoutDashboard, scene: 10 },
      { label: "Financial questions", icon: ClipboardList, scene: 1 },
    ],
  },
  {
    label: "Investigation",
    items: [
      { label: "Reviews", icon: FolderSearch, scene: 2 },
      { label: "Evidence", icon: FileCheck2, scene: 3 },
      { label: "Financial positions", icon: CheckSquare, scene: 4 },
      { label: "Actions", icon: ListChecks, scene: 6 },
      { label: "Approvals", icon: ShieldCheck, count: 3, scene: 7 },
    ],
  },
  {
    label: "Handoffs",
    items: [{ label: "Reports", icon: FileOutput, scene: 9 }],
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
    { label: "Question requiring an established position", icon: Activity, scene: 1 },
  ],
  Reviews: [
    { label: "Review boundary", icon: Activity, scene: 2 },
  ],
  Evidence: [
    { label: "Evidence chain reconstruction", icon: Activity, scene: 3 },
    { label: "Evidence change review", icon: Activity, scene: 8 },
  ],
  "Financial positions": [
    { label: "Position classification", icon: Activity, scene: 4 },
    { label: "Position established", icon: Activity, scene: 5 },
  ],
  Actions: [
    { label: "Action register", icon: Activity, scene: 6 },
  ],
  Approvals: [
    { label: "Approval boundary", icon: Activity, scene: 7 },
  ],
  Reports: [
    { label: "Financial position record", icon: Activity, scene: 9 },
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
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1] [@media(max-width:639px)]:hidden">{group.label}</p>
      {group.items.map((item) => <SidebarItem key={item.label} item={item} active={currentActive === item.label} onClick={() => onSelect(item)} />)}
    </nav>
  );
}

function PresentationController({ sceneNumber, blocked = false }: { sceneNumber: number; blocked?: boolean }) {
  const flow = useDemoFlow();
  const registry = useDemoPlaybackRegistry();
  const navigate = useNavigate();
  const playbackRef = useRef(flow.playback);
  const runningScene = useRef(0);
  const generationRef = useRef(0);
  const started = useRef(false);
  const loopTimer = useRef<number | null>(null);
  playbackRef.current = flow.playback;

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const timer = window.setTimeout(flow.startPresentation, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => () => {
    if (loopTimer.current !== null) window.clearTimeout(loopTimer.current);
    generationRef.current += 1;
    runningScene.current = 0;
  }, []);

  useEffect(() => {
    if (sceneNumber !== 10 || flow.playback.status !== "complete") return;
    loopTimer.current = window.setTimeout(() => {
      flow.resetPresentation();
      runningScene.current = 0;
      navigate("/demo-tests?scene=1");
      loopTimer.current = window.setTimeout(flow.startPresentation, 300);
    }, 2400);
    return () => {
      if (loopTimer.current !== null) window.clearTimeout(loopTimer.current);
    };
  }, [flow.playback.status, navigate, sceneNumber]);

  useEffect(() => {
    const generation = ++generationRef.current;
    let cancelled = false;
    const isAlive = () => !cancelled && generationRef.current === generation && sceneNumber === flow.currentScene;

    if (blocked) {
      runningScene.current = 0;
      return () => { cancelled = true; runningScene.current = 0; };
    }
    if (flow.playback.status !== "playing" || flow.playback.mode !== "presentation" || runningScene.current === sceneNumber) return () => { cancelled = true; };
    const script = demoPlaybackScripts.find((candidate) => candidate.scene === sceneNumber);
    if (!script || script.targets.length === 0) {
      if (sceneNumber === 10) {
        flow.completePresentation();
      }
      return () => { cancelled = true; runningScene.current = 0; };
    }
    runningScene.current = sceneNumber;
    const delay = async (duration: number) => { let elapsed = 0; while (elapsed < duration && isAlive()) { await new Promise((resolve) => window.setTimeout(resolve, 100)); if (playbackRef.current.status === "playing") elapsed += 100; } };
    const activateMilestone = async (targetId: string) => {
      for (let attempt = 0; attempt < 180 && isAlive(); attempt += 1) {
        if (playbackRef.current.status === "paused") { await new Promise((resolve) => window.setTimeout(resolve, 200)); continue; }
        if (playbackRef.current.status !== "playing") return false;
        if (!registry.hasTarget(targetId)) {
          await new Promise((resolve) => window.setTimeout(resolve, 100));
          continue;
        }
        await delay(650);
        if (!isAlive() || playbackRef.current.status !== "playing") return false;
        if (registry.activateTarget(targetId)) { await delay(500); return isAlive(); }
        await new Promise((resolve) => window.setTimeout(resolve, 100));
      }
      return false;
    };
    const run = async () => {
      for (let index = 0; index < script.targets.length && isAlive(); index += 1) {
        flow.setPlaybackStep(sceneNumber, index + 1);
        const target = script.targets[index];
        for (let repetition = 0; repetition < (target.repeat ?? 1) && isAlive(); repetition += 1) if (!(await activateMilestone(target.id))) return;
        await delay(target.settle ?? 700);
      }
    };
    void run();
    return () => { cancelled = true; runningScene.current = 0; };
  }, [blocked, flow.currentScene, flow.playback.mode, flow.playback.status, sceneNumber]);

  return null;
}

export function DemoTestsShell({ children, embedded = false, contentOnly = false, workspaceItems = [], activeWorkspace, onWorkspaceChange, sceneNumber, handoffLabel }: { children?: ReactNode; embedded?: boolean; contentOnly?: boolean; workspaceItems?: DemoTestsWorkspaceItem[]; activeWorkspace?: string; onWorkspaceChange?: (label: string) => void; sceneNumber?: number; handoffLabel?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const flow = useDemoFlow();
  const [active, setActive] = useState("Overview");
  const currentScene = sceneNumber ? sceneByNumber[sceneNumber] : undefined;
  const currentActive = currentScene?.parent ?? activeWorkspace ?? active;
  const activeViews = viewMap[currentActive] ?? [];

  const selectItem = (item: NavItem) => {
    setActive(item.label);
    onWorkspaceChange?.(item.label);
    if (!item.scene || embedded) return;
    if (!flow.canEnterScene(item.scene)) return;
    const nextRoute = `/demo-tests?scene=${item.scene}`;
    if (location.pathname === "/demo-tests" && location.search === `?scene=${item.scene}`) return;
    navigate(nextRoute);
  };

  const selectStartReview = () => {
    if (!embedded) navigate("/demo-tests?scene=1");
  };

  return (
    <main className={`${contentOnly ? "h-full min-h-0 w-full p-0" : embedded ? "h-full min-h-0 w-full p-0" : "min-h-screen px-3 py-3 sm:px-6 sm:py-6 lg:px-10 lg:py-10"} overflow-x-hidden bg-white text-[#18191a]`}>
      <section className={`${contentOnly ? "h-full min-h-0 max-w-none rounded-none border-0 shadow-none" : embedded ? "h-full min-h-0 max-w-none rounded-[14px] border border-[#e1e1e1] shadow-[0_12px_36px_rgba(15,34,39,0.08)]" : "min-h-[calc(100vh-0.75rem)] max-w-[1420px] rounded-[16px] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-1.5rem)] lg:min-h-[calc(100vh-2.5rem)]"} mx-auto flex w-full overflow-hidden bg-[#fafafa]`}>
        {!contentOnly && <aside className={`${embedded ? "flex w-[72px] min-w-[72px] px-1.5 py-3 sm:w-[184px] sm:min-w-[184px] sm:px-3 sm:py-4" : "flex w-[210px] min-w-[210px] px-3 py-5 sm:w-[240px] sm:min-w-[240px] sm:px-4 sm:py-6 [@media(max-width:639px)]:w-[72px] [@media(max-width:639px)]:min-w-[72px] [@media(max-width:639px)]:px-1.5 [@media(max-width:639px)]:py-3"} max-h-full shrink-0 flex-col overflow-y-auto border-r border-[#e1e1e1] bg-white`}>
          <div className="mb-7 flex items-center justify-between gap-2 px-2">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold tracking-[-0.03em] text-[#18191a]">Margin</p>
              <p className="mt-1 truncate text-[10px] text-[#969797] [@media(max-width:639px)]:hidden">Financial position workspace</p>
            </div>
            <button type="button" onClick={selectStartReview} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#25292a] transition hover:bg-[#f4f4f4]" aria-label="Start financial review">
              <img src="/logoimagetwo.png" alt="" className="h-4 w-auto object-contain" />
            </button>
          </div>

          <div className="space-y-6">
            {navigationGroups.map((group) => <SidebarGroup key={group.label} group={group} currentActive={currentActive} onSelect={selectItem} />)}

            {workspaceItems.length > 0 && (
              <nav aria-label="Additional workspace navigation" className="space-y-1 border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1] [@media(max-width:639px)]:hidden">Workspace views</p>
                {workspaceItems.map(({ label, icon: Icon }) => <SidebarItem key={label} item={{ label, icon: Icon }} active={currentActive === label} onClick={() => selectItem({ label, icon: Icon })} />)}
              </nav>
            )}

            {activeViews.length > 0 && (
              <nav aria-label={`${currentActive} views`} className="border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1] [@media(max-width:639px)]:hidden">Current scene</p>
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
                <p className="truncate text-[10px] text-[#969797]">Example Holdings Inc.</p>
              </div>
            </div>
          </div>
        </aside>}

        <section className={`${contentOnly ? "h-full px-0 py-0" : embedded ? "h-full px-3 py-3 md:px-5 md:py-4" : "px-3 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10"} min-w-0 flex-1 overflow-y-auto bg-[#fbfbfb]`}>
          {!contentOnly && <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button type="button" className="hidden min-w-0 shrink-0 items-center gap-1 rounded-[8px] border border-[#dedede] bg-white px-2.5 py-2 text-left text-[11px] font-medium text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4] md:flex" aria-label="Switch workspace">
                <span className="max-w-[150px] truncate">Example Holdings Inc. / Amazon US</span>
                <ChevronDown className="h-3 w-3 shrink-0 text-[#77797a]" />
              </button>
              <div className="relative min-w-0 max-w-[610px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.7] text-[#656767]" />
                <input placeholder="Search financial questions, records, positions, actions…" aria-label="Search Margin" className="h-[42px] w-full rounded-[20px] border-0 bg-[#f0f0f0] pl-10 pr-3 text-[12px] text-[#1e2021] outline-none placeholder:text-[#7d7e7f] focus:ring-2 focus:ring-[#ccd0d0] sm:text-[15px]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={selectStartReview} className="hidden h-8 items-center gap-1.5 rounded-[8px] bg-[#25292a] px-3 text-[11px] font-semibold text-white transition hover:bg-[#3b4142] sm:flex" aria-label="Start financial review">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Start review
              </button>
              <button type="button" onClick={() => selectItem({ label: "Approvals", icon: ShieldCheck, scene: 7 })} className="relative flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4]" aria-label="Approvals">
                <Bell className="h-4 w-4" strokeWidth={1.9} />
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#245BFF] px-1 text-[8px] font-semibold text-white">3</span>
              </button>
              <button type="button" aria-label="Evidence standard" className="hidden h-8 w-8 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4] sm:flex"><CircleHelp className="h-4 w-4" strokeWidth={1.9} /></button>
              <button type="button" aria-label="Workspace menu" className="hidden h-8 items-center gap-1.5 rounded-full bg-[#25292a] px-2 text-white sm:flex"><UserRound className="h-4 w-4" /><ChevronDown className="h-3 w-3" /></button>
              {!embedded && <div className="hidden items-center gap-2 rounded-[8px] border border-[#dedede] bg-white px-2.5 py-1.5 text-[10px] text-[#686a6b] sm:flex"><span className={`h-1.5 w-1.5 rounded-full ${handoffLabel ? "bg-[#7B4B86]" : flow.playback.status === "playing" ? "bg-[#4A7D5A]" : "bg-[#A0A1A1]"}`} />{handoffLabel ?? `Scene ${flow.playback.activeScene} of 10`}<button type="button" onClick={() => flow.playback.status === "complete" ? window.location.assign("/demo-tests?scene=1") : flow.playback.status === "paused" ? flow.resumePresentation() : flow.pausePresentation()} className="font-semibold text-[#315F89]">{flow.playback.status === "paused" ? "Resume" : flow.playback.status === "complete" ? "Replay" : "Pause"}</button></div>}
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
  return <main className="min-h-screen overflow-auto bg-white text-[#18191a]"><div className="flex min-h-screen items-center justify-center overflow-auto">{children}</div></main>;
}

const canonicalSceneCanvas = { width: 1120, height: 760 };

function ResponsiveSceneCanvas({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [mobileScale, setMobileScale] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const updateScale = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      setMobileScale(isMobile ? Math.min(1, frame.clientWidth / canonicalSceneCanvas.width) : 1);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    window.addEventListener("resize", updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  const isScaled = mobileScale < 1;

  return (
    <div
      ref={frameRef}
      className="w-full overflow-hidden"
      style={isScaled ? { height: canonicalSceneCanvas.height * mobileScale } : undefined}
    >
      <div
        style={isScaled
          ? {
              width: canonicalSceneCanvas.width,
              height: canonicalSceneCanvas.height,
              transform: `scale(${mobileScale})`,
              transformOrigin: "left top",
            }
          : undefined}
      >
        {children}
      </div>
    </div>
  );
}

const demoStatements: Record<number, string> = {
  1: "Margin turns the exception into a question Finance can answer.",
  2: "Bounding the review before the work expands.",
  3: "Connecting every record to the financial truth.",
  4: "Separating reported value from supported financial states.",
  5: "Writing the position Finance can defend.",
  6: "Giving every unresolved item an owner and an endpoint.",
  7: "Putting the decision where the team already works.",
  8: "Moving the work forward without moving authority.",
  9: "Making the answer durable beyond the investigation.",
  10: "Letting the evidence decide what happens next.",
};

function DemoStatementScreen({ statement, opening = false, closing = false, autoAdvance, onContinue }: { statement: string; opening?: boolean; closing?: boolean; autoAdvance: boolean; onContinue: () => void }) {
  const reduceMotion = useReducedMotion();
  const [typedStatement, setTypedStatement] = useState(reduceMotion ? statement : "");

  useEffect(() => {
    if (reduceMotion) {
      setTypedStatement(statement);
      return;
    }

    let index = 0;
    setTypedStatement("");
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedStatement(statement.slice(0, index));
      if (index >= statement.length) window.clearInterval(typingTimer);
    }, 34);

    return () => window.clearInterval(typingTimer);
  }, [reduceMotion, statement]);

  useEffect(() => {
    if (!autoAdvance || typedStatement.length < statement.length) return;
    const timer = window.setTimeout(onContinue, 900);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, onContinue, statement.length, typedStatement.length]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-10 font-google-sans text-[#182026] sm:px-10">
      <motion.section
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -28 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[820px] text-left"
        aria-label={closing ? "Demo closing statement" : opening ? "Demo opening statement" : "Demo scene statement"}
      >
        <h1 className="max-w-[760px] text-[30px] font-normal leading-[1.08] tracking-[-0.045em] text-[#182026] sm:text-[48px] md:text-[58px]">
          {typedStatement}
          {typedStatement.length < statement.length ? <span aria-hidden="true" className="ml-1 inline-block h-[1.05em] w-px translate-y-[0.12em] bg-[#182026]" /> : null}
        </h1>
        {!autoAdvance && !closing && typedStatement.length >= statement.length ? (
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
  const [accountQueryComplete, setAccountQueryComplete] = useState(false);
  const [openingStatementComplete, setOpeningStatementComplete] = useState(false);
  const [statementComplete, setStatementComplete] = useState(false);
  const queryScene = Number(new URLSearchParams(location.search).get("scene"));
  const requestedScene = queryScene >= 1 && queryScene <= sceneDefinitions.length ? queryScene : flow.currentScene;
  const presentationActive = flow.playback.mode === "presentation" && flow.playback.status !== "idle";
  const sceneNumber = presentationActive ? flow.currentScene : (flow.canEnterScene(requestedScene) ? requestedScene : flow.currentScene);
  const Scene = sceneByNumber[sceneNumber].component;
  const showClosingStatement = flow.playback.status === "complete";
  const showOpeningStatement = sceneNumber === 1 && !openingStatementComplete;
  const showStatement = !showClosingStatement && !showOpeningStatement && !statementComplete && (sceneNumber !== 1 || (introductionComplete && accountQueryComplete));
  const showIntroduction = sceneNumber === 1 && !introductionComplete;
  const showAccountQuery = sceneNumber === 1 && introductionComplete && !accountQueryComplete;
  const showGmailHandoff = presentationActive && sceneNumber === 3 && !completedGmailHandoff;
  const showGmailEvidence = presentationActive && sceneNumber === 3 && completedGmailHandoff && !completedEvidenceSource;
  const showFinanceHandoff = presentationActive && sceneNumber === 7 && completedHandoff !== "finance";
  const showApprovalHandoff = presentationActive && sceneNumber === 8 && completedHandoff !== "approval";
  const displayMode = showClosingStatement ? "closing-statement" : showStatement ? `statement-${sceneNumber}` : showIntroduction ? "introduction" : showAccountQuery ? "account-query" : showGmailHandoff ? "gmail-handoff" : showGmailEvidence ? "gmail-evidence" : showFinanceHandoff ? "finance-handoff" : showApprovalHandoff ? "approval-handoff" : `margin-scene-${sceneNumber}`;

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
    }
    setStatementComplete(false);
  }, [sceneNumber]);

  useEffect(() => {
    if (flow.playback.status === "complete") {
      setIntroductionComplete(false);
      setAccountQueryComplete(false);
      setCompletedGmailHandoff(false);
      setOpeningStatementComplete(false);
      setStatementComplete(false);
    }
  }, [flow.playback.status]);

  return (
    <>
      <PresentationController sceneNumber={sceneNumber} blocked={showOpeningStatement || showStatement || showClosingStatement || showIntroduction || showAccountQuery || showGmailHandoff || showGmailEvidence || showFinanceHandoff || showApprovalHandoff} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={displayMode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {showClosingStatement ? <DemoStatementScreen closing statement="Know what counts. Know what remains. Know what to do." autoAdvance onContinue={() => undefined} /> : showOpeningStatement ? <DemoStatementScreen opening statement="A reported recovery is not yet a financial position." autoAdvance={presentationActive} onContinue={() => setOpeningStatementComplete(true)} /> : showStatement ? <DemoStatementScreen statement={demoStatements[sceneNumber]} autoAdvance={presentationActive} onContinue={() => setStatementComplete(true)} /> : showIntroduction ? <IntroductionScene onInvestigate={() => setIntroductionComplete(true)} /> : showAccountQuery ? <DemoTestsShell sceneNumber={sceneNumber}><QueryStage onComplete={() => setAccountQueryComplete(true)} /></DemoTestsShell> : showGmailHandoff ? <ExternalHandoffShell><GmailHandoffTransition playing={flow.playback.status === "playing"} onComplete={() => setCompletedGmailHandoff(true)} /></ExternalHandoffShell> : showGmailEvidence ? <ExternalHandoffShell><GmailHandoffInterlude playing={flow.playback.status === "playing"} onComplete={() => setCompletedEvidenceSource(true)} /></ExternalHandoffShell> : showFinanceHandoff ? <ExternalHandoffShell><SlackHandoffInterlude context={financeControlSlackContext} label="Operational handoff" detail="Margin assigns the work; Slack shows that ownership reaches the operating team." playing={flow.playback.status === "playing"} onComplete={() => setCompletedHandoff("finance")} /></ExternalHandoffShell> : showApprovalHandoff ? <ExternalHandoffShell><SlackHandoffInterlude context={settlementReviewSlackContext} label="Customer approval recorded" detail="Margin prepares the action; Slack shows customer authority approving the defined boundary." playing={flow.playback.status === "playing"} onComplete={() => setCompletedHandoff("approval")} /></ExternalHandoffShell> : <DemoTestsShell sceneNumber={sceneNumber}><ResponsiveSceneCanvas><Scene embedded /></ResponsiveSceneCanvas></DemoTestsShell>}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function DemoTests() {
  return (
      <DemoFlowProvider><DemoPlaybackProvider><DemoTestsFlow /></DemoPlaybackProvider></DemoFlowProvider>
  );
}
