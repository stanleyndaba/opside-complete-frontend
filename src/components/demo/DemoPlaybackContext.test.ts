import { describe, expect, it } from "vitest";
import { createDemoPlaybackRegistry, demoPlaybackScripts } from "./DemoPlaybackContext";

function fakeTarget(disabled = false) {
  const events: Event[] = [];
  const target = {
    disabled,
    scrollIntoView: () => undefined,
    dispatchEvent: (event: Event) => { events.push(event); return true; },
    get events() { return events; },
  } as unknown as HTMLElement & { events: Event[] };
  return target;
}

describe("DemoPlaybackContext registry", () => {
  it("registers, activates, and removes semantic targets", () => {
    const registry = createDemoPlaybackRegistry();
    const target = fakeTarget();

    expect(registry.hasTarget("reported-case")).toBe(false);
    registry.registerTarget("reported-case", target);
    expect(registry.hasTarget("reported-case")).toBe(true);
    expect(registry.activateTarget("reported-case")).toBe(true);
    expect(target.events).toHaveLength(1);
    expect(target.events[0].type).toBe("click");

    registry.registerTarget("reported-case", null);
    expect(registry.hasTarget("reported-case")).toBe(false);
    expect(registry.activateTarget("reported-case")).toBe(false);
  });

  it("falls back to the semantic DOM selector and ignores disabled targets", () => {
    const target = fakeTarget();
    const root = {
      querySelector: <T extends HTMLElement>(selector: string) => selector === '[data-demo-target="begin-examination"]' ? target as T : null,
    };
    const registry = createDemoPlaybackRegistry(root);

    expect(registry.hasTarget("begin-examination")).toBe(true);
    expect(registry.activateTarget("begin-examination")).toBe(true);
    expect(target.events).toHaveLength(1);

    const disabled = fakeTarget(true);
    registry.registerTarget("begin-examination", disabled);
    expect(registry.activateTarget("begin-examination")).toBe(false);
    expect(disabled.events).toHaveLength(0);
  });

  it("ignores a registered target after it has been detached", () => {
    const target = fakeTarget();
    Object.defineProperty(target, "isConnected", { value: false });
    const registry = createDemoPlaybackRegistry();

    registry.registerTarget("stale-target", target);

    expect(registry.hasTarget("stale-target")).toBe(false);
    expect(registry.activateTarget("stale-target")).toBe(false);
    expect(target.events).toHaveLength(0);
  });
});

describe("demo scene playback adapters", () => {
  it("defines one adapter for every scene and stops at Scene 10", () => {
    expect(demoPlaybackScripts.map((script) => script.scene)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(demoPlaybackScripts.find((script) => script.scene === 10)?.targets).toEqual([]);
  });

  it("preserves the intended semantic milestones and staged repetitions", () => {
    const targets = (scene: number) => demoPlaybackScripts.find((script) => script.scene === scene)?.targets;

    expect(targets(1)?.map((target) => target.id)).toEqual(["reported-case", "review-boundary"]);
    expect(targets(2)?.map((target) => target.id)).toEqual(["begin-examination"]);
    expect(targets(3)?.map((target) => target.id)).toEqual(["proof-required", "proof-collect", "evidence-continue", "evidence-record-next", "evidence-chain"]);
    expect(targets(3)?.[3]).toMatchObject({ id: "evidence-record-next", repeat: 9 });
    expect(targets(4)?.[0]).toMatchObject({ id: "classification-state-next", repeat: 4 });
    expect(targets(5)?.[0]).toMatchObject({ id: "position-statement-next", repeat: 6 });
    expect(targets(5)?.map((target) => target.id)).toEqual(["position-statement-next", "financial-position"]);
    expect(targets(6)?.[0]).toMatchObject({ id: "action-owner-next", repeat: 3 });
    expect(targets(7)?.map((target) => target.id)).toEqual(["approval-boundary", "approval-commit"]);
    expect(targets(8)?.[0]).toMatchObject({ id: "evidence-change-next", repeat: 5 });
    expect(targets(9)?.map((target) => target.id)).toEqual(["durable-record"]);
  });
});
