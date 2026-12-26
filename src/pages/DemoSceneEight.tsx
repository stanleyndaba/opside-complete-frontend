import { Check, CircleCheck, CircleX, FileCheck2, Mail, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";
import { SceneEightSandboxEvents } from "@/components/demo/SandboxEventInsertions";

const evidenceSteps = [
  { label: "Payout evidence missing", detail: "Payment evidence is not yet in record" },
  { label: "Amazon response missing", detail: "Response absent in the continuing case record" },
  { label: "Settlement unverified", detail: "Amount and period remain unverified" },
  { label: "Reversal check pending", detail: "No later offset is confirmed for this payment" },
  { label: "Ledger treatment pending", detail: "Financial state awaits a conclusion supported by evidence" },
];

function Navbar() {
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
        <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#D8D8D8] bg-white text-[#272829]">
          <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
        </div>
      </div>
    </header>
  );
}

function SceneHeader({ complete, reducedMotion }: { complete: boolean; reducedMotion: boolean }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Reconciliation status</h1>
        </div>
        <motion.div
          animate={complete ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {complete ? "Evidence review staged" : "Evidence review in progress"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[780px] text-[12px] leading-5 text-[#77797A]">A matter is not closed because a provider marked it approved; it is closed only when new evidence supports the financial state recorded.</p>
    </div>
  );
}

function EvidenceTimeline({ stage, reducedMotion }: { stage: number; reducedMotion: boolean }) {
  return (
    <section className="rounded-[8px] border border-[#D9E3E9] bg-white px-5 py-5 sm:px-6">
      <div className="flex items-center justify-between gap-3 border-b border-[#E8ECEE] pb-4">
        <div>
          <p className="text-[11px] text-[#969797]">Continuing examination</p>
          <h2 className="mt-1 text-[15px] font-semibold tracking-tight text-[#252728]">New evidence enters the record</h2>
        </div>
        <FileCheck2 className="h-[18px] w-[18px] text-[#577383]" strokeWidth={1.7} />
      </div>
      <div className="relative mt-5 space-y-3">
        <div className="absolute bottom-5 left-[11px] top-5 w-px bg-[#DCE7EC]" />
        {evidenceSteps.map((step, index) => {
          const active = stage > index;
          return (
            <motion.div
              key={step.label}
              initial={reducedMotion ? false : { opacity: 0, x: -8 }}
              animate={active ? { opacity: 1, x: 0 } : { opacity: 0.48, x: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : index * 0.03 }}
              className="relative flex items-start gap-3"
            >
              <motion.div
                animate={active ? { backgroundColor: "#EAF4ED", borderColor: "#BFDAC7", color: "#4A7D5A" } : { backgroundColor: "#F6F7F7", borderColor: "#DCE1E2", color: "#A5AAAC" }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-white"
              >
                {active ? <Check className="h-3.5 w-3.5" strokeWidth={2.1} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
              </motion.div>
              <div className="min-w-0 flex-1 rounded-[6px] border border-[#EEF0F0] bg-[#FCFCFC] px-3 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <p className="text-[12px] font-medium tracking-tight text-[#333637]">{step.label}</p>
                  <span className={`text-[10px] ${active ? "text-[#4A7D5A]" : "text-[#A0A3A4]"}`}>{active ? "Reviewed" : "Awaiting"}</span>
                </div>
                <p className="mt-1 text-[11px] leading-4 text-[#858889]">{step.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ResultCard({ supported, visible, reducedMotion }: { supported: boolean; visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-[8px] border px-5 py-5 sm:px-6 ${supported ? "border-[#CFE3D5] bg-[#F8FCF9]" : "border-[#E5D6D1] bg-[#FFF9F7]"}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${supported ? "bg-[#EAF4ED] text-[#4A7D5A]" : "bg-[#F8ECE8] text-[#A65B48]"}`}>
                {supported ? <CircleCheck className="h-[18px] w-[18px]" strokeWidth={1.8} /> : <CircleX className="h-[18px] w-[18px]" strokeWidth={1.8} />}
              </div>
              <div>
                <p className={`text-[11px] ${supported ? "text-[#5E8068]" : "text-[#A66554]"}`}>{supported ? "Possible positive result" : "Evidence boundary"}</p>
                <h3 className="mt-1 text-[15px] font-semibold leading-5 tracking-tight text-[#303334]">{supported ? "$4,200 paid and reconciled" : "Not supported by available evidence"}</h3>
              </div>
            </div>
            <span className={`rounded-full border px-2.5 py-1 text-[10px] ${supported ? "border-[#CFE3D5] bg-white text-[#4A7D5A]" : "border-[#E5D6D1] bg-white text-[#A66554]"}`}>{supported ? "Supported" : "Unresolved"}</span>
          </div>
          <div className={`mt-5 border-t pt-4 ${supported ? "border-[#DCEBDF]" : "border-[#F0DFDA]"}`}>
            <p className={`text-[12px] font-medium tracking-tight ${supported ? "text-[#45684E]" : "text-[#804E42]"}`}>{supported ? "Closed as paid and reconciled" : "Unresolved; no durable closure is claimed."}</p>
            <p className="mt-2 text-[11px] leading-5 text-[#77797A]">{supported ? "Payout record, settlement match, reversal check, and ledger treatment support the recorded financial state." : "Available evidence does not establish payout for this approved item. The approval remains part of the history, not proof of payment."}</p>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function EmbeddedVerificationWorkspace() {
  const flow = useDemoFlow();
  const reducedMotion = useReducedMotion() ?? false;
  const committed = flow.verification.committed;
  const [stage, setStage] = useState(0);
  const [outcome, setOutcome] = useState<"positive" | "unresolved">("unresolved");
  const ledgerRows = [
    ["Approved amount", "$4,200"],
    ["Payout evidence", "Not provided"],
    ["Settlement match", "Unconfirmed"],
    ["Later offset", "Not assessed"],
    ["Ledger treatment", "Unconfirmed"],
  ];

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FBFBFB] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#DDE3E6] pb-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-tight text-[#7A8B94]">Scene 8 · Outcome verification</p>
                <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Reconciliation status</h1>
                <p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <motion.span
                  animate={committed ? { color: "#3F6B4E" } : { color: "#577383" }}
                  transition={{ duration: 0.35 }}
                  className="border-l-2 border-[#D9E3E9] pl-3 text-[11px] font-semibold"
                >
                  {committed ? "Review staged" : "Verification in progress"}
                </motion.span>
                <span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported baseline: $42,800</span>
              </div>
            </div>
            <p className="mt-4 max-w-[790px] text-[12px] leading-5 text-[#77797A]">A matter is not closed because a provider marked it approved. It is closed only when new evidence supports the financial state recorded.</p>
          </header>

          <div className="mt-5 border-l-2 border-[#315F89] pl-4">
            <p className="text-[11px] font-semibold uppercase tracking-tight text-[#577383]">Working question</p>
            <p className="mt-1 text-[15px] font-medium leading-6 tracking-tight text-[#303334]">Approval starts the work. Verification asks whether the expected financial result actually happened.</p>
          </div>

          <section className="mt-7 border-y border-[#DDE3E6] py-5">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="text-[11px] font-semibold text-[#577383]">Verification subject</p>
                <h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#252728]">Approved-but-unverified payment position</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] text-[#969797]">Pre-resolution state</p>
                <p className="mt-1 text-[12px] font-semibold tracking-tight text-[#8D612F]">Approved, payment not verified</p>
              </div>
            </div>
            <div className="mt-5 grid gap-x-10 gap-y-4 border-t border-[#E8ECEE] pt-4 text-[11px] sm:grid-cols-2">
              <div className="flex justify-between gap-4"><span className="text-[#969797]">Approved amount</span><strong className="text-[#315F89]">$4,200</strong></div>
              <div className="flex justify-between gap-4"><span className="text-[#969797]">Prior state</span><span className="text-right font-medium text-[#4D4F50]">Approved, payment not verified</span></div>
              <div className="flex justify-between gap-4"><span className="text-[#969797]">Approved authority</span><span className="text-right font-medium text-[#4D4F50]">Margin, within defined scope</span></div>
              <div className="flex justify-between gap-4"><span className="text-[#969797]">Case</span><span className="font-medium text-[#4D4F50]">Case 1842</span></div>
              <div className="sm:col-span-2"><span className="text-[#969797]">Verification question</span><p className="mt-1 text-[12px] font-medium tracking-tight text-[#4D4F50]">Did the payment reach the account and reconcile to the ledger?</p></div>
            </div>
            <p className="mt-5 border-t border-[#EBD1AE] pt-3 text-[10px] leading-4 text-[#97662F]">No closure is asserted unless available source evidence supports it.</p>
          </section>

          <div className="mt-7 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
            <section>
              <div className="flex items-end justify-between gap-4 border-b border-[#DDE3E6] pb-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#577383]">Execution feedback</p>
                  <h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#252728]">Evidence review shown</h2>
                </div>
                <FileCheck2 className="h-[18px] w-[18px] text-[#577383]" strokeWidth={1.7} />
              </div>
              <div className="relative mt-2">
                <div className="absolute bottom-5 left-[7px] top-5 w-px bg-[#DCE7EC]" />
                {evidenceSteps.map((step, index) => {
                  const recorded = index < stage;
                  return (
                    <motion.div key={step.label} initial={reducedMotion ? false : { opacity: 0, x: -8 }} animate={recorded ? { opacity: 1, x: 0 } : { opacity: 0.48, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : index * 0.03 }} className="relative flex items-start gap-4 border-b border-[#EEF1F2] py-4 last:border-b-0">
                      <motion.div animate={recorded ? { backgroundColor: "#EAF4ED", borderColor: "#BFDAC7", color: "#4A7D5A" } : { backgroundColor: "#FBFBFB", borderColor: "#DCE1E2", color: "#A5AAAC" }} transition={{ duration: reducedMotion ? 0 : 0.25 }} className="z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-[#FBFBFB]">
                        {recorded ? <Check className="h-2.5 w-2.5" strokeWidth={2.1} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                      </motion.div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><p className="text-[12px] font-medium tracking-tight text-[#333637]">{step.label}</p><span className={`text-[10px] ${recorded ? "text-[#4A7D5A]" : "text-[#A0A3A4]"}`}>{recorded ? "Recorded" : "Awaiting"}</span></div>
                        <p className="mt-1 text-[11px] leading-4 text-[#858889]">{step.detail}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3E6] pt-4">
                <p className="text-[11px] font-medium tracking-tight text-[#577383]">{stage} of 5 evidence items reviewed</p>
                <button type="button" data-demo-target="evidence-change-next" onClick={() => setStage((value) => Math.min(value + 1, evidenceSteps.length))} disabled={stage >= evidenceSteps.length} className="border-b border-[#315F89] pb-0.5 text-[11px] font-semibold text-[#315F89] disabled:border-[#BFC7CA] disabled:text-[#A0A3A4]">{stage >= evidenceSteps.length ? "Evidence review complete" : "Review next evidence item"}</button>
              </div>
            </section>

            <aside className="border-l border-[#DDE3E6] pl-0 lg:pl-8">
              <div className="border-b border-[#DDE3E6] pb-3"><p className="text-[11px] font-semibold text-[#577383]">Verification ledger</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#343637]">Financial comparison</h2></div>
              <div className="divide-y divide-[#EEF1F2] text-[11px]">{ledgerRows.map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3"><span className="text-[#969797]">{label}</span><span className={`text-right font-medium tracking-tight ${value === "Confirmed" || value === "Matched" ? "text-[#4A7D5A]" : "text-[#4D4F50]"}`}>{value}</span></div>)}</div>
              <div className="mt-5 border-t border-[#CFE3D5] pt-4"><p className="text-[10px] text-[#5E8068]">Current evidence state</p><p className="mt-1 text-[16px] font-semibold tracking-tight text-[#45684E]">Outcome remains unverified</p></div>
            </aside>
          </div>

          {stage >= evidenceSteps.length ? <section className={`mt-8 border-y py-5 ${outcome === "positive" ? "border-[#CFE3D5]" : "border-[#E5D6D1]"}`}><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8ECEE] pb-4"><p className={`text-[11px] font-semibold ${outcome === "positive" ? "text-[#5E8068]" : "text-[#A66554]"}`}>Outcome decision</p><div className="flex flex-wrap gap-3"><button type="button" disabled onClick={() => setOutcome("positive")} className={`border-b pb-0.5 text-[11px] font-semibold ${outcome === "positive" ? "border-[#4A7D5A] text-[#4A7D5A]" : "border-transparent text-[#77797A]"}`}>Supported result unavailable</button><button type="button" onClick={() => setOutcome("unresolved")} className={`border-b pb-0.5 text-[11px] font-semibold ${outcome === "unresolved" ? "border-[#A65B48] text-[#A65B48]" : "border-transparent text-[#77797A]"}`}>Show unresolved result</button></div></div><div className="flex items-start gap-3 pt-4"><div className={outcome === "positive" ? "text-[#4A7D5A]" : "text-[#A65B48]"}>{outcome === "positive" ? <CircleCheck className="h-[18px] w-[18px]" strokeWidth={1.8} /> : <CircleX className="h-[18px] w-[18px]" strokeWidth={1.8} />}</div><div><h2 className="text-[16px] font-semibold tracking-tight text-[#303334]">{outcome === "positive" ? "$4,200 paid and reconciled" : "Not supported by available evidence"}</h2><p className="mt-2 text-[12px] leading-5 text-[#4D4F50]">{outcome === "positive" ? "Payout record, settlement match, reversal check, and ledger treatment support the recorded financial state." : "Unresolved; no durable closure is claimed. The approval remains history, not proof of payment."}</p><p className="mt-3 text-[11px] text-[#77797A]">Evidence types: Payout record · Settlement record · Amazon response · Accounting ledger</p></div></div></section> : null}

          <SceneCursorTarget scene={8} targetId="verified-outcome" label="Review evidence and stage outcome" completeLabel="Evidence review staged" />
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">The outcome remains unresolved on current evidence. Margin can carry that limit into a draft position record for review.</p>
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneEight({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [stage, setStage] = useState(embedded ? 0 : reducedMotion ? evidenceSteps.length + 1 : 0);

  useEffect(() => {
    if (embedded) {
      setStage(0);
      return;
    }

    if (reducedMotion) {
      setStage(evidenceSteps.length + 1);
      return;
    }

    setStage(0);
    const timers = evidenceSteps.map((_, index) => window.setTimeout(() => setStage(index + 1), 550 + index * 500));
    timers.push(window.setTimeout(() => setStage(evidenceSteps.length + 1), 3000));
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const complete = stage > evidenceSteps.length;

  if (embedded) return <EmbeddedVerificationWorkspace />;

  return (
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={8} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <SceneHeader complete={complete} reducedMotion={reducedMotion} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-[#E4E4E4] bg-white px-4 py-3 text-[11px] text-[#686A6B]">
              <span className="font-medium text-[#343637]">{flow.caseFile.title}</span>
              <span>Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong></span>
            </div>
            <div className="mt-5 space-y-5">
              <EvidenceTimeline stage={stage} reducedMotion={reducedMotion} />
              <AnimatePresence>
                {complete ? (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.4 }}
                    className="grid gap-5 lg:grid-cols-2"
                  >
                    <ResultCard supported visible={false} reducedMotion={reducedMotion} />
                    <ResultCard supported={false} visible={complete} reducedMotion={reducedMotion} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
              <AnimatePresence>
                {complete ? (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.15 }}
                    className="border-t border-[#E4E4E4] pt-5"
                  >
                    <p className="text-[15px] font-medium tracking-tight text-[#4D4F50]">Margin does not call the work finished because someone said “approved.”</p>
                    <p className="mt-2 text-[15px] font-medium tracking-tight text-[#4D4F50]">The record closes when the financial state supports closure.</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <SceneEightSandboxEvents />
            {embedded && stage >= evidenceSteps.length ? (
              <SceneCursorTarget
                scene={8}
                label="Review evidence and stage outcome"
                completeLabel="Evidence review staged"
                onCommit={() => setStage(evidenceSteps.length + 1)}
              />
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
