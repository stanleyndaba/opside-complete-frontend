import { createContext, useContext, useMemo, useReducer, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { YouCursor as MousePointer2 } from "@/components/demo/YouCursor";

export type DemoStage =
  | "reported"
  | "examined"
  | "connected"
  | "classified"
  | "position-established"
  | "assigned"
  | "approved"
  | "verified"
  | "recorded"
  | "next-step";

export type DemoPlaybackState = {
  mode: "guided" | "presentation";
  status: "idle" | "playing" | "paused" | "complete";
  activeScene: number;
  activeStep: number;
  speed: "normal" | "fast";
};

// Temporary manual review mode: re-enable when the scene-by-scene demo is ready for autonomous playback.
export const DEMO_AUTO_PLAYBACK_ENABLED = false;

export type DemoFlowState = {
  currentScene: number;
  completedScenes: number[];
  stage: DemoStage;
  caseFile: {
    title: string;
    reportedAmount: number;
    marketplace: string;
    entity: string;
    asin: string;
    providerCaseId: string;
    period: string;
    requiredRecords: number;
    availableRecords: number;
    missingRecord: string;
    sources: string[];
    reconciliationNote: string;
  };
  evidence: { connected: boolean; selectedItem: string; chainComplete: boolean };
  classifications: { committed: boolean; controllerNote: string; items: Array<{ amount: number; label: string; state: string }> };
  position: { established: boolean; closure: "not-complete" | "verified" };
  actions: { assigned: boolean; approved: boolean; register: Array<{ amount: number; owner: string; nextAction: string }> };
  verification: { committed: boolean; supportedPaid: number; unresolved: number };
  record: { built: boolean; exported: boolean; shared: boolean };
  nextStep: { started: boolean };
};

type DemoFlowAction =
  | { type: "commit-scene"; scene: number; controllerNote?: string }
  | { type: "mark-exported" }
  | { type: "mark-shared" }
  | { type: "start-next-step" }
  | { type: "reset" };

const stageByScene: Record<number, DemoStage> = {
  1: "reported",
  2: "examined",
  3: "connected",
  4: "classified",
  5: "position-established",
  6: "assigned",
  7: "approved",
  8: "verified",
  9: "recorded",
  10: "next-step",
};

const initialState: DemoFlowState = {
  currentScene: 1,
  completedScenes: [],
  stage: "reported",
  caseFile: {
    title: "FBA inventory reimbursement — Q1 financial position",
    reportedAmount: 42800,
    marketplace: "Amazon US",
    entity: "Avenrow Commerce Group",
    asin: "B0MARGIN42",
    providerCaseId: "1842",
    period: "January 1–March 31",
    requiredRecords: 6,
    availableRecords: 5,
    missingRecord: "Payout detail for one settlement period",
    sources: [
      "Provider recovery report",
      "Amazon settlement records",
      "Inventory movement records",
      "Amazon case history",
      "Payout records",
      "Accounting ledger",
    ],
    reconciliationNote: "$6,300 is the open position within the $42,800 baseline: $4,200 payment not verified plus $2,100 incomplete evidence. It is not an additional category.",
  },
  evidence: { connected: false, selectedItem: "FBA inventory reimbursement — Q1", chainComplete: false },
  classifications: {
    committed: false,
    controllerNote: "",
    items: [
      { amount: 31400, label: "Paid and reconciled", state: "supported" },
      { amount: 4200, label: "Approved, payment not verified", state: "action-required" },
      { amount: 3600, label: "Reversed or offset", state: "reversed" },
      { amount: 2100, label: "Incomplete evidence", state: "incomplete" },
      { amount: 1500, label: "No action justified", state: "closed-with-rationale" },
    ],
  },
  position: { established: false, closure: "not-complete" },
  actions: {
    assigned: false,
    approved: false,
    register: [
      { amount: 4200, owner: "Margin", nextAction: "Trace payout and follow up" },
      { amount: 3600, owner: "Customer finance", nextAction: "Correct ledger treatment" },
      { amount: 2100, owner: "Customer operations", nextAction: "Supply missing receiving evidence" },
      { amount: 1500, owner: "None", nextAction: "Close with rationale" },
    ],
  },
  verification: { committed: false, supportedPaid: 31400, unresolved: 6300 },
  record: { built: false, exported: false, shared: false },
  nextStep: { started: false },
};

const initialPlayback: DemoPlaybackState = {
  mode: "guided",
  status: "idle",
  activeScene: 1,
  activeStep: 0,
  speed: "normal",
};

function reducer(state: DemoFlowState, action: DemoFlowAction): DemoFlowState {
  if (action.type === "reset") return initialState;
  if (action.type === "mark-exported") return { ...state, record: { ...state.record, exported: true } };
  if (action.type === "mark-shared") return { ...state, record: { ...state.record, shared: true } };
  if (action.type === "start-next-step") return { ...state, nextStep: { started: true } };
  if (action.type !== "commit-scene") return state;

  const scene = action.scene;
  if (scene !== state.currentScene || scene < 1 || scene > 10) return state;
  const completedScenes = state.completedScenes.includes(scene) ? state.completedScenes : [...state.completedScenes, scene];
  const nextScene = Math.min(10, scene + 1);
  return {
    ...state,
    currentScene: nextScene,
    completedScenes,
    stage: stageByScene[scene],
    evidence: scene === 3 ? { ...state.evidence, connected: true, chainComplete: true } : state.evidence,
    classifications: scene === 4 ? { ...state.classifications, committed: true, controllerNote: action.controllerNote ?? state.classifications.controllerNote } : state.classifications,
    position: scene === 5 ? { established: true, closure: "not-complete" } : state.position,
    actions: scene === 6 ? { ...state.actions, assigned: true } : scene === 7 ? { ...state.actions, assigned: true, approved: true } : state.actions,
    verification: scene === 8 ? { ...state.verification, committed: true } : state.verification,
    record: scene === 9 ? { ...state.record, built: true } : state.record,
  };
}

type DemoFlowContextValue = DemoFlowState & {
  isManaged: boolean;
  commitScene: (scene: number, controllerNote?: string) => void;
  canEnterScene: (scene: number) => boolean;
  markExported: () => void;
  markShared: () => void;
  startNextStep: () => void;
  resetFlow: () => void;
  playback: DemoPlaybackState;
  startPresentation: () => void;
  pausePresentation: () => void;
  resumePresentation: () => void;
  resetPresentation: () => void;
  setPlaybackStep: (scene: number, step: number) => void;
  completePresentation: () => void;
};

const DemoFlowContext = createContext<DemoFlowContextValue | null>(null);

export function DemoFlowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [playback, setPlayback] = useState(initialPlayback);
  const value = useMemo<DemoFlowContextValue>(() => ({
    ...state,
    isManaged: true,
    commitScene: (scene, controllerNote) => dispatch({ type: "commit-scene", scene, controllerNote }),
    canEnterScene: (scene) => scene <= state.currentScene,
    markExported: () => dispatch({ type: "mark-exported" }),
    markShared: () => dispatch({ type: "mark-shared" }),
    startNextStep: () => dispatch({ type: "start-next-step" }),
    resetFlow: () => dispatch({ type: "reset" }),
    playback,
    startPresentation: () => setPlayback((current) => ({ ...current, mode: "presentation", status: "playing" })),
    pausePresentation: () => setPlayback((current) => ({ ...current, status: "paused" })),
    resumePresentation: () => setPlayback((current) => ({ ...current, mode: "presentation", status: "playing" })),
    resetPresentation: () => { dispatch({ type: "reset" }); setPlayback(initialPlayback); },
    setPlaybackStep: (scene, step) => setPlayback((current) => ({ ...current, activeScene: scene, activeStep: step })),
    completePresentation: () => setPlayback((current) => ({ ...current, status: "complete", activeScene: 10 })),
  }), [playback, state]);
  return <DemoFlowContext.Provider value={value}>{children}</DemoFlowContext.Provider>;
}

export function useDemoFlow() {
  const context = useContext(DemoFlowContext);
  if (context) return context;
  return {
    ...initialState,
    isManaged: false,
    commitScene: () => undefined,
    canEnterScene: () => true,
    markExported: () => undefined,
    markShared: () => undefined,
    startNextStep: () => undefined,
    resetFlow: () => undefined,
    playback: initialPlayback,
    startPresentation: () => undefined,
    pausePresentation: () => undefined,
    resumePresentation: () => undefined,
    resetPresentation: () => undefined,
    setPlaybackStep: () => undefined,
    completePresentation: () => undefined,
  } satisfies DemoFlowContextValue;
}

export function SceneCursorTarget({ scene, label, completeLabel, onCommit, onBeforeCommit, targetId, isComplete = false }: { scene: number; label: string; completeLabel?: string; onCommit?: () => void; onBeforeCommit?: () => boolean; targetId?: string; isComplete?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const unlocked = !flow.isManaged || flow.currentScene === scene;
  const complete = isComplete || flow.completedScenes.includes(scene);
  const commit = (event: MouseEvent<HTMLButtonElement>) => {
    if (!unlocked || complete || !event.currentTarget.isConnected) return;
    if (onBeforeCommit && !onBeforeCommit()) return;
    onCommit?.();
    flow.commitScene(scene);
  };
  return (
    <div className="mt-5 flex justify-end">
      <motion.button
        type="button"
        data-demo-target={targetId ?? `scene-${scene}-commit`}
        onClick={commit}
        disabled={!unlocked || complete}
        className={`relative inline-flex min-h-10 items-center gap-2 rounded-[8px] border px-4 py-2 text-[12px] font-semibold tracking-tight transition-colors ${complete ? "border-[#CFE3D5] bg-[#F2FAF4] text-[#3F6B4E]" : unlocked ? "border-[#18191A] bg-[#18191A] text-white hover:bg-[#303233]" : "cursor-not-allowed border-[#E7E7E7] bg-[#F7F7F7] text-[#A0A1A1]"}`}
        whileHover={unlocked && !complete && !reducedMotion ? { y: -1 } : undefined}
        whileTap={unlocked && !complete && !reducedMotion ? { scale: 0.98 } : undefined}
      >
        {DEMO_AUTO_PLAYBACK_ENABLED && unlocked && !complete ? <motion.span aria-hidden="true" animate={reducedMotion ? undefined : { x: [0, 5, 0], y: [0, -2, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}><MousePointer2 className="h-4 w-4" /></motion.span> : null}
        {complete ? (completeLabel ?? "Committed") : unlocked ? label : `Locked — complete Scene ${scene - 1}`}
      </motion.button>
    </div>
  );
}
