import { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from "react";

export type DemoPlaybackTarget = {
  id: string;
  settle?: number;
  repeat?: number;
};

export type DemoScenePlaybackScript = {
  scene: number;
  targets: DemoPlaybackTarget[];
};

export const demoPlaybackScripts: DemoScenePlaybackScript[] = [
  { scene: 1, targets: [{ id: "reported-case", settle: 700 }, { id: "review-boundary", settle: 900 }] },
  { scene: 2, targets: [{ id: "begin-examination", settle: 1100 }] },
  { scene: 3, targets: [{ id: "proof-required", settle: 900 }, { id: "proof-collect", settle: 7600 }, { id: "evidence-continue", settle: 500 }, { id: "evidence-record-next", repeat: 9, settle: 650 }, { id: "evidence-chain", settle: 850 }] },
  { scene: 4, targets: [{ id: "classification-state-next", repeat: 4, settle: 500 }, { id: "classification-commit", settle: 1200 }] },
  { scene: 5, targets: [{ id: "position-statement-next", repeat: 6, settle: 500 }, { id: "financial-position", settle: 1200 }] },
  { scene: 6, targets: [{ id: "action-owner-next", repeat: 3, settle: 500 }, { id: "action-register", settle: 1200 }] },
  { scene: 7, targets: [{ id: "approval-boundary", settle: 700 }, { id: "approval-commit", settle: 1200 }] },
  { scene: 8, targets: [{ id: "evidence-change-next", repeat: 5, settle: 450 }, { id: "verified-outcome", settle: 1200 }] },
  { scene: 9, targets: [{ id: "durable-record", settle: 1400 }] },
  { scene: 10, targets: [] },
];

type DemoPlaybackRegistry = {
  registerTarget: (id: string, element: HTMLElement | null) => void;
  activateTarget: (id: string) => boolean;
  hasTarget: (id: string) => boolean;
};

export function createDemoPlaybackRegistry(root?: { querySelector: <T extends HTMLElement>(selector: string) => T | null }) {
  const targets = new Map<string, HTMLElement>();
  const registerTarget = (id: string, element: HTMLElement | null) => {
    if (element) targets.set(id, element);
    else targets.delete(id);
  };
  const findTarget = (id: string) => {
    const registered = targets.get(id);
    if (registered && registered.isConnected !== false) return registered;
    if (registered) targets.delete(id);
    const queried = root?.querySelector<HTMLElement>(`[data-demo-target="${id}"]`) ?? null;
    return queried && queried.isConnected !== false ? queried : null;
  };
  const activateTarget = (id: string) => {
    const element = findTarget(id);
    if (!element || ("disabled" in element && Boolean(element.disabled))) return false;
    element.scrollIntoView?.({ behavior: "smooth", block: "center" });
    const clickEvent = typeof MouseEvent === "function"
      ? new MouseEvent("click", { bubbles: true, cancelable: true, view: typeof window === "undefined" ? undefined : window })
      : ({ type: "click" } as Event);
    element.dispatchEvent(clickEvent);
    return true;
  };
  return { registerTarget, activateTarget, hasTarget: (id: string) => Boolean(findTarget(id)) };
}

const DemoPlaybackRegistryContext = createContext<DemoPlaybackRegistry | null>(null);

export function DemoPlaybackProvider({ children }: { children: ReactNode }) {
  const registry = useRef(createDemoPlaybackRegistry(document)).current;
  const value = useMemo(() => registry, [registry]);
  return <DemoPlaybackRegistryContext.Provider value={value}>{children}</DemoPlaybackRegistryContext.Provider>;
}

export function useDemoPlaybackRegistry() {
  const context = useContext(DemoPlaybackRegistryContext);
  if (!context) throw new Error("useDemoPlaybackRegistry must be used inside DemoPlaybackProvider");
  return context;
}

export function useDemoTarget(id: string) {
  const { registerTarget } = useDemoPlaybackRegistry();
  return useCallback((element: HTMLElement | null) => registerTarget(id, element), [id, registerTarget]);
}
