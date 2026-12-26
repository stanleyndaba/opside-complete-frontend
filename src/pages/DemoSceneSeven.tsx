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
          <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Authority boundary</h1>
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
      <div className="border-b border-[#DCE8EE] bg-[#F8FBFE] px-5 py-5 sm:px-6"><p className="text-[10px] font-semibold text-[#315F89]">Work prepared · decision required</p><h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#182026]">Margin has defined the work. You approve only the bounded next step.</h2><p className="mt-2 max-w-[820px] text-[11px] leading-5 text-[#59676F]">Margin has bounded the $4,200 approved-but-unverified position and defined the payout trace, case continuity, and follow-up. The decision is whether Margin may carry out that work within the existing scope, pending your explicit authorization and confirmation.</p></div>
      <div className="grid gap-px bg-[#DCE8EE] sm:grid-cols-3"><div className="bg-white px-4 py-3"><p className="text-[10px] text-[#7C8991]">Scope prepared</p><p className="mt-1 text-[12px] font-semibold text-[#315F89]">Payout and settlement trail</p><p className="mt-1 text-[10px] text-[#6D797F]">Defined; approval pending</p></div><div className="bg-white px-4 py-3"><p className="text-[10px] text-[#7C8991]">Decision requested</p><p className="mt-1 text-[15px] font-semibold text-[#315F89]">$4,200 follow-through</p><p className="mt-1 text-[10px] text-[#6D797F]">Payout trace and follow-up</p></div><div className="bg-[#FFFBF5] px-4 py-3"><p className="text-[10px] text-[#97662F]">Still yours</p><p className="mt-1 text-[12px] font-semibold text-[#8D612F]">Account authority</p><p className="mt-1 text-[10px] text-[#805D44]">GL, scope, submissions, decisions</p></div></div>
    </section>
  );
}

function ApprovalRequestCard({ approved }: { approved: boolean }) {
  return (
    <section className="mt-5 rounded-[8px] border border-[#EBD1AE] bg-[#FFFBF5] px-5 py-5 sm:px-6"><p className="text-[10px] font-semibold text-[#97662F]">Your decision</p><h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#5F5145]">{approved ? "Defined follow-through approved" : "Approve the defined follow-through"}</h2><p className="mt-2 text-[11px] leading-5 text-[#805D44]">This authorizes Margin to trace the relevant payout, maintain case continuity, document follow-up, and verify the resulting payment or exception. It does not authorize account changes, consequential submissions, additional scope, or a commercial decision.</p><div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#8D612F]"><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Defined scope only</span><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Read-only / no GL mutation</span><span className="rounded-full bg-[#FFF1DE] px-2.5 py-1">Customer retains authority</span></div></section>
  );
}

function SurgicalAuthorizationHero({ approved }: { approved: boolean }) {
  return (
    <section className="mt-7">
      <div className="border-b border-[#DCE3E7] pb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#315F89]">Limited execution mandate · Q1 2026</p>
            <h2 className="mt-2 max-w-[800px] text-[22px] font-semibold leading-tight tracking-tight text-[#182026] sm:text-[27px]">Authorize payout trace on $4,200 unverified recovery</h2>
            <p className="mt-2 text-[11px] font-medium text-[#59676F]">Provider-reported: $42,800 · Avenrow Commerce Group · Amazon US · Case 1842 · <span className="text-[#315F89]">{approved ? "Follow-through authorized" : "Awaiting controller authorization"}</span></p>
          </div>
          <span className={`border-l-2 pl-3 py-1.5 text-[10px] font-semibold ${approved ? "border-[#79A88A] text-[#3F6B4E]" : "border-[#D94A32] text-[#B94432]"}`}>{approved ? "Authorized" : "Authorization required"}</span>
        </div>
        <p className="mt-4 max-w-[900px] text-[12px] leading-5 text-[#4F5E66]">Margin has established <strong className="font-semibold text-[#182026]">$31,400</strong>, routed <strong className="font-semibold text-[#182026]">$5,700</strong> in separately assigned finance and operations tasks; a no-action item remains <strong className="font-semibold text-[#182026]">$1,500</strong> not pursued. One item—<strong className="font-semibold text-[#182026]">$4,200</strong>, approved but payment not verified—requires payout tracing and provider follow-up. Approval below lets Margin perform that defined work while account, ledger, and commercial authority remain with you.</p>
      </div>
      <div className="mt-5 grid border-y border-[#D9E0E3] sm:grid-cols-2">
        <div className="py-4 sm:pr-7 sm:py-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#68777F]">{approved ? "Work authorized" : "Work requested"}</p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h3 className="text-[13px] font-semibold tracking-tight text-[#26353D]">Defined payout trace</h3><p className="text-[20px] font-semibold tabular-nums tracking-tight text-[#26353D]">$4,200</p></div>
          <dl className="mt-3 grid gap-x-4 gap-y-2 border-t border-[#E8ECEE] pt-3 text-[10px] leading-4 sm:grid-cols-[138px_minmax(0,1fr)]"><dt className="font-semibold text-[#758087]">Execution window</dt><dd className="text-[#4F5E66]">5 business days</dd><dt className="font-semibold text-[#758087]">Follow-up</dt><dd className="text-[#4F5E66]">Amazon settlement follow-up</dd><dt className="font-semibold text-[#758087]">Case record</dt><dd className="text-[#4F5E66]">Case 1842 continuity</dd></dl>
        </div>
        <div className="border-t border-[#D9E0E3] py-4 sm:border-l sm:border-t-0 sm:py-5 sm:pl-7">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#68777F]">Customer authority retained</p>
          <p className="mt-2 text-[13px] font-semibold tracking-tight text-[#26353D]">No transfer of decision rights</p>
          <dl className="mt-3 grid gap-x-4 gap-y-2 border-t border-[#E8ECEE] pt-3 text-[10px] leading-4 sm:grid-cols-[138px_minmax(0,1fr)]"><dt className="font-semibold text-[#758087]">Account</dt><dd className="text-[#4F5E66]">Account control</dd><dt className="font-semibold text-[#758087]">Ledger</dt><dd className="text-[#4F5E66]">Ledger authority</dd><dt className="font-semibold text-[#758087]">Commercial</dt><dd className="text-[#4F5E66]">Commercial decisions</dd><dt className="font-semibold text-[#758087]">Scope</dt><dd className="text-[#4F5E66]">Scope expansion</dd></dl>
        </div>
      </div>
      <div className="mt-5 border-y border-[#D9E0E3]">
        <div className="hidden grid-cols-3 border-b border-[#E8ECEE] py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7C8991] sm:grid"><p>Position disposition</p><p className="border-l border-[#E8ECEE] pl-5">Decision item</p><p className="border-l border-[#E8ECEE] pl-5">Decision authority</p></div>
        <div className="grid sm:grid-cols-3">
          <div className="border-b border-[#E8ECEE] py-3 sm:border-b-0 sm:pr-5"><p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7C8991] sm:hidden">Position disposition</p><p className="mt-1 text-[20px] font-semibold tabular-nums tracking-tight text-[#26353D]">$38,600</p><p className="mt-1 text-[10px] text-[#69757B]">Classified or routed</p><p className="mt-1 text-[10px] leading-4 text-[#69757B]">Reconciled, routed, or closed</p></div>
          <div className="border-b border-[#E8ECEE] py-3 sm:border-b-0 sm:border-l sm:px-5"><p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7C8991] sm:hidden">Decision item</p><p className="mt-1 text-[20px] font-semibold tabular-nums tracking-tight text-[#26353D]">$4,200</p><p className="mt-1 text-[10px] text-[#69757B]">Decision requested</p><p className="mt-1 text-[10px] leading-4 text-[#69757B]">One defined payout trace</p></div>
          <div className="py-3 sm:border-l sm:pl-5"><p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7C8991] sm:hidden">Decision authority</p><p className="mt-1 text-[16px] font-semibold tracking-tight text-[#26353D]">100% customer-held</p><p className="mt-1 text-[10px] text-[#69757B]">Authority retained</p><p className="mt-1 text-[10px] leading-4 text-[#69757B]">Account, ledger, scope, decisions</p></div>
        </div>
      </div>
    </section>
  );
}

const executionItems = [
  "Trace the $4,200 payout trail across Amazon settlement batches and reimbursement logs",
  "Maintain continuity on Case 1842 / Seller Central record without duplicating claims",
  "Prepare and log provider follow-up requesting missing settlement batch references",
  "Verify cash clearing or log an exception within 5 business days for your close",
];

const hardLockItems = [
  "Zero Seller Central / ERP mutations — settings, bank details, and GL entries stay unchanged",
  "Zero unapproved external submissions — no formal disputes or filings without your sign-off",
  "Zero commercial commitments — no fee settlements, write-offs, or binding agreements",
  "Zero scope creep — locked to Q1 2026, Amazon US, and the $4,200 item",
];

function GuardrailComparison() {
  return (
    <section className="mt-8" aria-labelledby="guardrail-title">
      <div className="border-t border-[#DCE3E7] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D7478]">The authority firewall</p><h2 id="guardrail-title" className="mt-1 text-[16px] font-semibold tracking-tight text-[#25292B]">What Margin executes vs. what stays strictly with you</h2></div>
      <div className="mt-4 grid lg:grid-cols-2">
        <div className="py-4 pr-5 lg:pr-8"><div className="mb-4 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center text-[#4169D7]"><Check className="h-4 w-4" strokeWidth={2.5} /></span><h3 className="text-[12px] font-semibold uppercase tracking-[0.09em] text-[#315F89]">Margin may execute <span className="ml-1 normal-case font-medium text-[#7C8991]">· Proposed execution</span></h3></div><div className="space-y-3">{executionItems.map((item) => <div key={item} className="flex gap-3 border-t border-[#E8ECEE] pt-3 text-[11px] leading-5 text-[#4D5A61]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4169D7]" strokeWidth={2.2} /><span>{item}</span></div>)}</div></div>
        <div className="border-t border-[#BFC9CF] py-4 lg:border-l lg:border-t-0 lg:pl-8"><div className="mb-4 flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center text-[#667075]"><ShieldCheck className="h-4 w-4" strokeWidth={2} /></span><h3 className="text-[12px] font-semibold uppercase tracking-[0.09em] text-[#596166]">Margin may not execute without approval <span className="ml-1 normal-case font-medium text-[#7C8991]">· Hard lock</span></h3></div><div className="space-y-3">{hardLockItems.map((item) => <div key={item} className="flex gap-3 border-t border-[#E8ECEE] pt-3 text-[11px] leading-5 text-[#697277]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9BA5AA]" /><span>{item}</span></div>)}</div></div>
      </div>
    </section>
  );
}

function MandateStrip({ approved, onApprove, includeActionIntro = false }: { approved: boolean; onApprove: () => void; includeActionIntro?: boolean }) {
  return (
    <section className="mt-8 border-t border-[#DCE3E7] pt-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D7478]">Defined work order</p>
      <dl className="mt-4 grid gap-x-8 gap-y-3 text-[11px] leading-5 sm:grid-cols-[160px_minmax(0,1fr)]">
        {includeActionIntro ? <><dt className="font-semibold text-[#687277]">Work order</dt><dd className="text-[#343637]">Investigate and follow up on the $4,200 approved-but-unverified payment position.</dd></> : null}
        <dt className="font-semibold text-[#687277]">Question</dt><dd className="text-[#343637]">Can the approved $4,200 payout be verified through settlement, cash and provider records?</dd>
        <dt className="font-semibold text-[#687277]">Scope</dt><dd className="text-[#343637]">Payout tracing, case continuity, documented follow-up, and verification of the resulting payment or exception.</dd>
        <dt className="font-semibold text-[#687277]">Closure condition</dt><dd className="text-[#343637]">Verified cash clearing or a documented exception within 5 business days for your close.</dd>
        <dt className="font-semibold text-[#687277]">Target</dt><dd className="text-[#343637]">$4,200 unverified payout</dd>
        <dt className="font-semibold text-[#687277]">Window</dt><dd className="text-[#343637]">5 business days</dd>
        <dt className="font-semibold text-[#687277]">Record</dt><dd className="text-[#343637]">Workspace mandate, not legal POA</dd>
        <dt className="font-semibold text-[#687277]">Escalation</dt><dd className="text-[#343637]">Controller approval before external filing</dd>
      </dl>
      <div className="mt-5 border-t border-[#DCE3E7] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D7478]">Decision</p><p className="mt-2 text-[12px] font-semibold leading-5 text-[#343637]">You are authorizing targeted payout verification on $4,200—not transferring account control, signing authority, or open-ended scope.</p><div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" onClick={onApprove} disabled={approved} className="inline-flex items-center gap-2 rounded-[7px] bg-[#18191A] px-4 py-2.5 text-[12px] font-semibold tracking-tight text-white transition-colors hover:bg-[#303233] disabled:cursor-not-allowed disabled:bg-[#EAF4ED] disabled:text-[#3F6B4E]">{approved ? "$4,200 payout trace authorized" : "Authorize $4,200 payout trace"}<ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} /></button><button type="button" disabled={approved} onClick={() => undefined} className="text-[11px] font-semibold text-[#747C80] underline decoration-[#C7CDCF] underline-offset-4 disabled:cursor-not-allowed disabled:no-underline">Hold / decline follow-through</button></div></div>
      {approved ? <p className="mt-4 border-t border-[#DCEBDF] pt-3 text-[10px] font-semibold tracking-tight text-[#3F6B4E]">Mandate active · 5-business-day window · Case 1842 · Scope locked</p> : null}
    </section>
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
          className="border-l-2 border-[#BFC9CF] py-2 pl-5 sm:pl-6"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[#5A61B9]"><ArrowRight className="h-4 w-4" strokeWidth={1.8} /></div>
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

            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Authority boundary</h1><p className="mt-2 text-[12px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title} · {flow.caseFile.entity} · {flow.caseFile.marketplace} · Case {flow.caseFile.providerCaseId}</p></div>
              <div className="flex flex-wrap items-center justify-end gap-2"><span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-tight ${approved ? "border-[#CFE3D5] bg-[#EAF4ED] text-[#3F6B4E]" : "border-[#D94A32] bg-[#D94A32] text-white"}`}>{approved ? "Defined follow-through approved" : "Authorization required"}</span><span className="text-[12px] font-semibold tracking-tight text-[#315F89]">Provider-reported baseline: $42,800</span></div>
            </div>
            <p className="mt-3 max-w-[780px] text-[12px] leading-5 text-[#77797A]">Margin carries the agreed financial work forward while the customer retains authority over consequential decisions, scope, and external action.</p>
          </header>

          <SurgicalAuthorizationHero approved={approved} />
          <GuardrailComparison />
          <MandateStrip approved={approved} onApprove={() => setConfirmationOpen(true)} includeActionIntro />

          <SceneCursorTarget scene={7} targetId="approval-commit" label="Approve defined follow-through" completeLabel="Defined follow-through approved" onBeforeCommit={() => { setConfirmationOpen(true); return false; }} />
          <p className="mt-7 border-t border-[#E4E4E4] pt-5 text-[13px] font-medium tracking-tight text-[#4D4F50]">{approved ? "The defined payout trace is authorized. Account control, signing authority, and commercial decisions remain with the customer." : "A narrow work order is ready. You do not hand over the business; you authorize the agreed financial work."}</p>
        </div>
      </div>
      <AnimatePresence>
        {confirmationOpen ? <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18191A]/45 px-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirmationOpen(false); }}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="approval-confirmation-title" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.2 }} className="w-full max-w-[420px] rounded-[10px] bg-white p-6 shadow-[0_24px_70px_rgba(15,34,39,0.28)]">
            <p className="text-[11px] font-semibold text-[#6D7478]">Confirm authority</p><h2 id="approval-confirmation-title" className="mt-2 text-[20px] font-semibold tracking-tight text-[#18191A]">Accept the defined follow-through?</h2><p className="mt-3 text-[12px] leading-5 text-[#667075]">Margin may trace the payout, maintain the case record, document the follow-up, and verify the resulting payment or exception. Account changes, external submissions, and expanded scope remain with you.</p>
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
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={7} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <BoundaryHeader ready={stage >= 3} reducedMotion={reducedMotion} />
            <p className="mt-3 text-[11px] font-medium leading-5 tracking-tight text-[#4D4F50]">{flow.caseFile.title} · Provider-reported baseline: <strong className="font-semibold text-[#315F89]">${flow.caseFile.reportedAmount.toLocaleString("en-US")}</strong> · {flow.caseFile.entity} · {flow.caseFile.marketplace} · Case {flow.caseFile.providerCaseId}</p>
            <SurgicalAuthorizationHero approved={embeddedApproved} />
            <GuardrailComparison />
            <div className="mt-5 space-y-5">
              <ProposedAction visible={stage >= 1} reducedMotion={reducedMotion} />
              {stage >= 3 ? <MandateStrip approved={embeddedApproved} onApprove={() => setApproved((current) => !current)} /> : null}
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
