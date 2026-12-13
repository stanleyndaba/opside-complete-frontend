import { ArrowRight, Check, Mail, Search, ShieldCheck, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

const marginOwns = [
  "Evidence preparation",
  "Case continuity",
  "Payout tracing",
  "Follow-up record",
  "Status updates",
  "Outcome verification",
];

const customerControls = [
  "Consequential submissions",
  "Account changes",
  "External authorization",
  "Approval of additional scope",
  "Final commercial decision",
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

function BoundaryHeader({ ready, reducedMotion }: { ready: boolean; reducedMotion: boolean }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-[#969797]">Approvals / Approval boundary · Q1 2026</p>
          <h1 className="mt-2 text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">A defined follow-through is ready for your approval</h1>
        </div>
        <motion.div
          animate={ready ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {ready ? "Approval boundary ready" : "Defining control"}
        </motion.div>
      </div>
      <p className="mt-3 max-w-[780px] text-[12px] leading-5 text-[#77797A]">Margin has already established the financial position and prepared the next step. You are approving one defined follow-through—not handing over the business or giving Margin authority beyond the agreed work.</p>
    </div>
  );
}

function ApprovalReliefBanner() {
  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#C9DFF2] bg-white">
      <div className="border-b border-[#DCE8EE] bg-[#F8FBFE] px-5 py-5 sm:px-6"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#315F89]">Work prepared · decision required</p><h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#182026]">Margin has done the work. You only approve the defined next step.</h2><p className="mt-2 max-w-[820px] text-[11px] leading-5 text-[#59676F]">Margin has isolated the $4,200 approved-but-unverified position, assembled the payout trail, preserved the case continuity, and prepared the follow-up. The only decision left here is whether Margin may continue that defined follow-through within the existing scope.</p></div>
      <div className="grid gap-px bg-[#DCE8EE] sm:grid-cols-3"><div className="bg-white px-4 py-3"><p className="text-[10px] text-[#7C8991]">Already prepared</p><p className="mt-1 text-[12px] font-semibold text-[#315F89]">Evidence and case trail</p><p className="mt-1 text-[10px] text-[#6D797F]">Connected and documented</p></div><div className="bg-white px-4 py-3"><p className="text-[10px] text-[#7C8991]">Decision requested</p><p className="mt-1 text-[15px] font-semibold text-[#315F89]">$4,200 follow-through</p><p className="mt-1 text-[10px] text-[#6D797F]">Payout trace and follow-up</p></div><div className="bg-[#FFFBF5] px-4 py-3"><p className="text-[10px] text-[#97662F]">Still yours</p><p className="mt-1 text-[12px] font-semibold text-[#8D612F]">Account authority</p><p className="mt-1 text-[10px] text-[#805D44]">GL, scope, submissions, decisions</p></div></div>
    </section>
  );
}

function ApprovalRequestCard({ approved }: { approved: boolean }) {
  return (
    <section className="mt-5 rounded-[8px] border border-[#EBD1AE] bg-[#FFFBF5] px-5 py-5 sm:px-6"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#97662F]">Your decision</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#5F5145]">{approved ? "Defined follow-through approved" : "Approve the defined follow-through"}</h2><p className="mt-2 text-[11px] leading-5 text-[#805D44]">This authorizes Margin to trace the relevant payout, maintain case continuity, document follow-up, and verify the resulting payment or exception. It does not authorize account changes, consequential submissions, additional scope, or a commercial decision.</p><div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#8D612F]"><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Defined scope only</span><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Read-only / no GL mutation</span><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Customer retains authority</span></div></section>
  );
}

function ProposedAction({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF0FF] text-[#5A61B9]"><ArrowRight className="h-4 w-4" strokeWidth={1.8} /></div>
            <div>
              <p className="text-[11px] text-[#656BA8]">Proposed action</p>
              <p className="mt-2 text-[15px] font-semibold leading-5 tracking-tight text-[#424A92]">Investigate and follow up on the $4,200 approved-but-unverified payment position.</p>
              <p className="mt-2 text-[11px] leading-5 text-[#777A9B]">Defined scope: payout tracing, continuity of the case record, and a documented follow-up.</p>
            </div>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function ResponsibilityColumn({ title, items, customer, visible, reducedMotion }: { title: string; items: string[]; customer?: boolean; visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-[8px] border px-5 py-5 sm:px-6 ${customer ? "border-[#EBD1AE] bg-[#FFFBF5]" : "border-[#C9DFF2] bg-[#F8FBFE]"}`}
        >
          <div className={`mb-4 flex items-center gap-2 border-b pb-4 ${customer ? "border-[#F0DEC7]" : "border-[#DCEAF6]"}`}>
            {customer ? <ShieldCheck className="h-4 w-4 text-[#C97823]" strokeWidth={1.8} /> : <Check className="h-4 w-4 text-[#0B74DE]" strokeWidth={1.9} />}
            <h2 className={`text-[14px] font-semibold tracking-tight ${customer ? "text-[#8D612F]" : "text-[#315F89]"}`}>{title}</h2>
          </div>
          <div className="space-y-2.5">
            {items.map((item, index) => (
              <motion.div
                key={item}
                initial={reducedMotion ? false : { opacity: 0, x: customer ? 8 : -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.06 }}
                className="flex items-center gap-3 rounded-[6px] border border-white/80 bg-white/75 px-3 py-2.5"
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${customer ? "bg-[#C97823]" : "bg-[#0B74DE]"}`} />
                <span className="text-[12px] tracking-tight text-[#4D4F50]">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function ApprovalPanel({ visible, approved, onApprove, reducedMotion }: { visible: boolean; approved: boolean; onApprove?: () => void; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#969797]">Customer authority</p>
              <p className="mt-1 text-[13px] font-medium tracking-tight text-[#222425]">Approval is meaningful because the defined boundary is visible.</p>
            </div>
            <motion.button
              type="button"
              aria-pressed={approved}
              onClick={onApprove}
              disabled={!onApprove}
              animate={approved ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#18191A", color: "#FFFFFF", borderColor: "#18191A" }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="inline-flex items-center gap-2 rounded-[7px] border px-4 py-2.5 text-[12px] font-medium tracking-tight disabled:cursor-not-allowed disabled:opacity-75"
            >
              {approved ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : null}
              {approved ? "Defined follow-through approved" : onApprove ? "Approve defined follow-through" : "Approve with cursor target below"}
            </motion.button>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={approved ? "approved" : "pending"}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
              className={`mt-4 border-t pt-4 text-[11px] leading-5 ${approved ? "border-[#DCEBDF] text-[#587361]" : "border-[#EEEEEE] text-[#77797A]"}`}
            >
              {approved ? "Margin may carry the defined evidence work forward. Consequential submissions, account changes, and final commercial decisions remain with the customer." : "No external action or expanded scope is authorized until this defined follow-through is approved."}
            </motion.p>
          </AnimatePresence>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function BoundaryStatement({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]"
        >
          You do not hand over the business. You hand over the agreed financial work.
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function EmbeddedApprovalWorkspace() {
  const flow = useDemoFlow();
  const approved = flow.actions.approved;
  const [boundaryReviewed, setBoundaryReviewed] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const definedScope = [
    "Trace the relevant payout record",
    "Maintain continuity of the Amazon case record",
    "Prepare and document follow-up",
    "Verify the resulting payment or exception",
  ];
  const notIncluded = [
    "Account changes",
    "Consequential submissions",
    "Additional marketplaces or periods",
    "Expanded commercial scope",
  ];

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">
            <p className="text-[11px] text-[#969797]">Approvals / Approval boundary</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Approval boundary</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title}</p></div>
              <div className="flex flex-wrap items-center justify-end gap-2"><span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-tight ${approved ? "border-[#CFE3D5] bg-[#EAF4ED] text-[#3F6B4E]" : "border-[#D94A32] bg-[#D94A32] text-white"}`}>{approved ? "Defined follow-through approved" : "Authorization required"}</span><span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported baseline: $42,800</span></div>
            </div>
            <p className="mt-3 max-w-[780px] text-[12px] leading-5 text-[#77797A]">Margin carries the agreed financial work forward while the customer retains authority over consequential decisions, scope, and external action.</p>
          </header>

          <ApprovalReliefBanner />
          <ApprovalRequestCard approved={approved} />
          <p className="mt-5 text-[12px] font-medium tracking-tight text-[#4D4F50]">Review the boundary before approving. You are authorizing defined follow-through only.</p><button type="button" data-demo-target="approval-boundary" onClick={() => setBoundaryReviewed(true)} className={`mt-3 rounded-[7px] border px-3 py-2 text-[11px] font-semibold tracking-tight ${boundaryReviewed ? "border-[#CFE3D5] bg-[#EAF4ED] text-[#3F6B4E]" : "border-[#DCE5EA] bg-[#F7FAFC] text-[#315F89]"}`}>{boundaryReviewed ? "Authority boundary reviewed" : "Review authority boundary"}</button>

          <section className="mt-7 px-1 sm:px-2" aria-labelledby="approval-follow-through-title">
            <div className="flex items-start gap-3"><div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#34393C] text-white"><ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} /></div><div><p id="approval-follow-through-title" className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6D7478]">Proposed follow-through</p><p className="mt-2 text-[16px] font-semibold leading-6 tracking-tight text-[#25292B]">Investigate and follow up on the $4,200 approved-but-unverified payment position.</p></div></div>
            <div className="relative mt-5 ml-3 border-l border-[#DDE2E4] pl-7 sm:ml-4 sm:pl-9">
              <div className="relative pb-5"><span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#4B5358] ring-4 ring-[#FBFBFB] sm:-left-[41px]" /><p className="text-[11px] font-semibold text-[#34393C]">Defined scope</p><p className="mt-1 text-[12px] leading-5 text-[#747C80]">Payout tracing, case continuity, documented follow-up, and verification of the resulting payment or exception.</p></div>
              <div className="relative pb-5"><span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#4169D7] ring-4 ring-[#FBFBFB] sm:-left-[41px]" /><p className="text-[11px] font-semibold text-[#34393C]">Margin carries the work</p><ul className="mt-2 space-y-2">{definedScope.map((item) => <li key={item} className="flex gap-2 text-[12px] leading-5 text-[#667075]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4169D7]" strokeWidth={2} />{item}</li>)}</ul></div>
              <div className="relative"><span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#AEB7BB] bg-white ring-4 ring-[#FBFBFB] sm:-left-[41px]" /><p className="text-[11px] font-semibold text-[#6D7478]">Outside the boundary</p><ul className="mt-2 space-y-2">{notIncluded.map((item) => <li key={item} className="flex gap-2 text-[12px] leading-5 text-[#858D91]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AEB7BB]" />{item}</li>)}</ul></div>
            </div>
          </section>

          <div className="mt-7 grid gap-7 lg:grid-cols-2">
            <section className="px-1 sm:px-2" aria-labelledby="margin-owns-title"><div className="mb-4 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4169D7] text-white"><Check className="h-3 w-3" strokeWidth={2.5} /></span><h2 id="margin-owns-title" className="text-[14px] font-semibold tracking-tight text-[#315F89]">Margin will own</h2></div><div className="space-y-3">{marginOwns.map((item) => <div key={item} className="flex items-center gap-3"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4169D7] text-white"><Check className="h-3 w-3" strokeWidth={2.5} /></span><span className="text-[12px] tracking-tight text-[#4D4F50]">{item}</span></div>)}</div><button type="button" onClick={() => setConfirmationOpen(true)} disabled={approved} className="mt-6 inline-flex items-center rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold tracking-tight text-white transition-colors hover:bg-[#303233] disabled:cursor-not-allowed disabled:bg-[#EAF4ED] disabled:text-[#3F6B4E]">{approved ? "Defined follow-through approved" : "Accept"}</button></section>
            <section className="px-1 sm:px-2" aria-labelledby="customer-control-title"><div className="mb-4 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DDE2E4] text-[#667075]"><ShieldCheck className="h-3 w-3" strokeWidth={2} /></span><h2 id="customer-control-title" className="text-[14px] font-semibold tracking-tight text-[#6D7478]">Customer retains control over</h2></div><div className="space-y-3">{customerControls.map((item) => <div key={item} className="flex items-center gap-3"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDE2E4] text-[#667075]"><Check className="h-3 w-3" strokeWidth={2.5} /></span><span className="text-[12px] tracking-tight text-[#4D4F50]">{item}</span></div>)}</div><p className="mt-5 border-t border-[#E4E8E9] pt-4 text-[11px] leading-5 text-[#747C80]">Approval authorizes defined follow-through only. It does not authorize Margin to change the account, make commercial commitments, or expand the scope.</p></section>
          </div>

          <section className="mt-5 rounded-[8px] border border-[#CFCFCF] bg-white px-5 py-5 sm:px-6"><div className="mb-4 flex items-center justify-between border-b border-[#EEEEEE] pb-4"><div><h2 className="text-[14px] font-semibold tracking-tight text-[#343637]">Authority record</h2><p className="mt-1 text-[11px] text-[#969797]">A durable workspace record, not a legal signature.</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-tight ${approved ? "bg-[#EAF4ED] text-[#3F6B4E]" : "bg-[#F4F4F4] text-[#77797A]"}`}>{approved ? "Approved" : "Pending"}</span></div><div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{[["Requested authority", "Defined payout investigation"], ["Authority holder", "Margin, within agreed scope"], ["Customer decision", "Approve or decline follow-through"], ["Escalation rule", "Customer approval required"], ["Closure condition", "Verified outcome or documented exception"], ["Scope status", "Defined"]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-[#F1F1F1] pb-2 text-[11px]"><span className="text-[#969797]">{label}</span><span className="text-right font-medium tracking-tight text-[#4D4F50]">{value}</span></div>)}</div><p className="mt-4 text-[11px] leading-5 text-[#77797A]">No external action or expanded scope is authorized until this defined follow-through is approved.</p></section>

          <SceneCursorTarget scene={7} targetId="approval-commit" label="Approve defined follow-through" completeLabel="Defined follow-through approved" onBeforeCommit={() => { setConfirmationOpen(true); return false; }} />
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[15px] font-medium tracking-tight text-[#4D4F50]">{approved ? "Margin may carry the defined evidence work forward. Consequential submissions, account changes, and final commercial decisions remain with the customer. You do not hand over the business; you hand over the agreed financial work." : "You do not hand over the business. You hand over the agreed financial work."}</p>
        </div>
      </div>
      <AnimatePresence>
        {confirmationOpen ? <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18191A]/45 px-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirmationOpen(false); }}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="approval-confirmation-title" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.2 }} className="w-full max-w-[420px] rounded-[10px] bg-white p-6 shadow-[0_24px_70px_rgba(15,34,39,0.28)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6D7478]">Confirm authority</p><h2 id="approval-confirmation-title" className="mt-2 text-[20px] font-semibold tracking-tight text-[#18191A]">Accept the defined follow-through?</h2><p className="mt-3 text-[12px] leading-5 text-[#667075]">Margin may trace the payout, maintain the case record, document the follow-up, and verify the resulting payment or exception. Account changes, external submissions, and expanded scope remain with you.</p>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setConfirmationOpen(false)} className="rounded-[7px] border border-[#DDE2E4] bg-white px-4 py-2.5 text-[12px] font-semibold text-[#4D4F50] hover:bg-[#F7F8F8]">Not now</button><button type="button" onClick={() => { setConfirmationOpen(false); setBoundaryReviewed(true); flow.commitScene(7); }} className="rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold text-white hover:bg-[#303233]">Accept</button></div>
          </motion.div>
        </motion.div> : null}
      </AnimatePresence>
    </main>
  );
}

export default function DemoSceneSeven({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();
  const [stage, setStage] = useState(embedded || reducedMotion ? 3 : 0);
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    if (embedded) {
      setStage(3);
      return;
    }

    if (reducedMotion) {
      setStage(3);
      return;
    }

    setStage(0);
    const timers = [
      window.setTimeout(() => setStage(1), 650),
      window.setTimeout(() => setStage(2), 1350),
      window.setTimeout(() => setStage(3), 2200),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [embedded, reducedMotion]);

  const embeddedApproved = embedded ? flow.actions.approved : approved;

  if (embedded) return <EmbeddedApprovalWorkspace />;

  return (
    <main className={embedded ? "h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={7} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <BoundaryHeader ready={stage >= 3} reducedMotion={reducedMotion} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-[#E4E4E4] bg-white px-4 py-3 text-[11px] text-[#686A6B]">
              <span className="font-medium text-[#343637]">{flow.caseFile.title}</span>
              <span>Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong></span>
            </div>
            <ApprovalReliefBanner />
            <ApprovalRequestCard approved={embeddedApproved} />
            <div className="mt-5 space-y-5">
              <ProposedAction visible={stage >= 1} reducedMotion={reducedMotion} />
              <div className="grid gap-5 lg:grid-cols-2">
                <ResponsibilityColumn title="Margin will own" items={marginOwns} visible={stage >= 2} reducedMotion={reducedMotion} />
                <ResponsibilityColumn title="Customer retains control over" items={customerControls} customer visible={stage >= 2} reducedMotion={reducedMotion} />
              </div>
              <ApprovalPanel visible={stage >= 3} approved={embeddedApproved} onApprove={embedded ? undefined : () => setApproved((current) => !current)} reducedMotion={reducedMotion} />
              <BoundaryStatement visible={stage >= 3} reducedMotion={reducedMotion} />
            </div>
            {embedded ? (
              <SceneCursorTarget
                scene={7}
                label="Approve defined follow-through"
                completeLabel="Defined follow-through approved"
                onCommit={() => {
                  setApproved(true);
                  setStage(3);
                }}
              />
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
