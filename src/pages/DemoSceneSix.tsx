import { ArrowUpRight, Check, ClipboardCheck, Mail, MousePointer2, Search, Store } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SceneCursorTarget, useDemoFlow } from "@/components/demo/DemoFlowContext";
import { SceneFlowControls } from "@/components/demo/SceneFlowControls";

type ActionItem = {
  amount: string;
  state: string;
  owner: string;
  action: string;
  dependency: string;
  dueDate: string;
  escalation: string;
  approval: string;
  closureTest: string;
  tone: "cobalt" | "orange" | "warning" | "neutral" | "indigo";
};

const actionItems: ActionItem[] = [
  {
    amount: "$4,200",
    state: "Approved, payment unverified",
    owner: "Margin",
    action: "Trace payout and follow up",
    dependency: "Required before escalation",
    dueDate: "Within 5 business days",
    escalation: "Customer finance",
    approval: "Required before escalation",
    closureTest: "Payout evidence or documented exception",
    tone: "cobalt",
  },
  {
    amount: "$3,600",
    state: "Reversed or offset",
    owner: "Customer finance",
    action: "Correct ledger treatment",
    dependency: "Customer-controlled",
    dueDate: "Next close",
    escalation: "Controller review",
    approval: "Customer-controlled",
    closureTest: "Ledger correction confirmed",
    tone: "warning",
  },
  {
    amount: "$2,100",
    state: "Incomplete evidence",
    owner: "Customer operations",
    action: "Supply missing receiving evidence",
    dependency: "Missing source record",
    dueDate: "Within 5 business days",
    escalation: "Return to operations owner",
    approval: "Not applicable",
    closureTest: "Evidence received or gap accepted",
    tone: "neutral",
  },
  {
    amount: "$1,500",
    state: "No action justified",
    owner: "None",
    action: "Preserve no-action rationale",
    dependency: "Customer informed",
    dueDate: "At closure",
    escalation: "No escalation unless new evidence",
    approval: "Customer informed",
    closureTest: "Rationale recorded",
    tone: "indigo",
  },
];

const toneStyles = {
  cobalt: { border: "#C9DFF2", background: "#F8FBFE", dot: "#0B74DE", value: "#315F89" },
  orange: { border: "#EBD1AE", background: "#FFFBF5", dot: "#C97823", value: "#8D612F" },
  warning: { border: "#E5CACA", background: "#FFF9F9", dot: "#A45757", value: "#8B5555" },
  neutral: { border: "#E0E0E0", background: "#FCFCFC", dot: "#858787", value: "#686A6B" },
  indigo: { border: "#D4D6F0", background: "#FAFAFF", dot: "#5A61B9", value: "#5159A1" },
};

const ownerAvatars: Record<string, string> = {
  Margin: "/demo-headshot-margin.png",
  "Customer finance": "/demo-headshot-finance.png",
  "Customer operations": "/demo-headshot-operations.png",
};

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

function RegisterHeader({ complete, reducedMotion, context }: { complete: boolean; reducedMotion: boolean; context: string }) {
  return (
    <div className="border-b border-[#E4E4E4] pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-[11px] font-medium tracking-tight text-[#4D4F50]">{context}</p>
          <h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Action register</h1>
        </div>
        <motion.div
          animate={complete ? { backgroundColor: "#EAF4ED", color: "#3F6B4E", borderColor: "#CFE3D5" } : { backgroundColor: "#F4F4F4", color: "#77797A", borderColor: "#E5E5E5" }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className="rounded-full border px-3 py-1.5 text-[11px]"
        >
          {complete ? "Actions assigned" : "Assigning ownership"}
        </motion.div>
      </div>
    </div>
  );
}

function Field({ label, value, tone }: { label: string; value: string; tone?: ActionItem["tone"] }) {
  const styles = tone ? toneStyles[tone] : null;
  return (
    <div className="min-w-0">
      <p className="text-[10px] text-[#969797]">{label}</p>
      <p style={styles ? { color: styles.value } : undefined} className="mt-1 text-[11px] leading-4 tracking-tight text-[#4D4F50]">{value}</p>
    </div>
  );
}

function ActionRow({ item, index, visibleCount, reducedMotion }: { item: ActionItem; index: number; visibleCount: number; reducedMotion: boolean }) {
  const visible = index < visibleCount;
  const styles = toneStyles[item.tone];

  return (
    <AnimatePresence initial={!reducedMotion}>
      {visible ? (
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-5 sm:pl-7"
        >
          {index < actionItems.length - 1 ? <div className="absolute bottom-0 left-[3px] top-0 w-px bg-[#C9D6DE]" aria-hidden="true" /> : null}
          <span style={{ backgroundColor: styles.dot }} className="absolute left-0 top-[24px] z-10 h-1.5 w-1.5 rounded-full ring-2 ring-white" aria-hidden="true" />
          <p className="pb-2 pt-1 text-[10px] leading-4 tracking-tight text-[#66737F]">{index === 0 ? "Margin takes the defined payout trace first." : `The next owned action follows ${actionItems[index - 1].owner} · ${actionItems[index - 1].action}.`}</p>
          <div className="flex items-start gap-3 py-3 sm:gap-4">
            {ownerAvatars[item.owner] ? <img src={ownerAvatars[item.owner]} alt={`${item.owner} owner`} className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-white" /> : <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9D6DE] bg-white text-[10px] text-[#7E8589]">—</span>}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><p style={{ color: styles.value }} className="text-[16px] font-semibold tracking-tight">{item.amount}</p><p className="text-[12px] font-medium tracking-tight text-[#222425]">{item.state}</p><span className="text-[10px] text-[#7E8589]">{item.owner}</span></div>
              <p className="mt-1 text-[11px] font-medium tracking-tight text-[#364852]">{item.action}</p>
              <p className="mt-1 text-[10px] font-semibold tracking-tight" style={{ color: item.owner === "Margin" ? "#315F89" : item.owner === "None" ? "#5159A1" : "#8B5555" }}>{item.owner === "Margin" ? "Margin will carry this follow-through." : item.owner === "None" ? "No further action unless new evidence arrives." : "Your team carries this defined step."}</p>
              <div className="mt-2 grid gap-x-4 gap-y-2 text-[10px] leading-4 sm:grid-cols-2 lg:grid-cols-4"><Field label="Dependency" value={item.dependency} /><Field label="Due state" value={item.dueDate} /><Field label="Escalation path" value={item.escalation} /><Field label="Closure test" value={item.closureTest} /></div>
            </div>
          </div>
        </motion.article>
      ) : null}
    </AnimatePresence>
  );
}

function ActionRegister({ visibleCount, reducedMotion }: { visibleCount: number; reducedMotion: boolean }) {
  return (
    <section className="overflow-hidden bg-white px-1 py-1 sm:px-2">
      <div className="mb-4 flex items-center justify-between border-b border-[#E7EEF2] pb-4">
        <div className="flex items-center gap-2"><ClipboardCheck className="h-4 w-4 text-[#5E6061]" strokeWidth={1.7} /><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Action register</h2></div>
        <span className="text-[11px] text-[#969797]">{visibleCount} of {actionItems.length} assigned</span>
      </div>
      <div className="relative">
        {actionItems.map((item, index) => <ActionRow key={item.amount} item={item} index={index} visibleCount={visibleCount} reducedMotion={reducedMotion} />)}
      </div>
    </section>
  );
}

function HandoffSummary() {
  return (
    <section className="mt-5 overflow-hidden rounded-[8px] border border-[#C9DFF2] bg-white">
      <div className="border-b border-[#DCE8EE] bg-[#F8FBFE] px-5 py-5 sm:px-6">
        <p className="text-[10px] font-semibold text-[#315F89]">Completed work · handoff ready</p>
        <h2 className="mt-1 text-[17px] font-semibold tracking-tight text-[#182026]">Margin has done the reconstruction. Here is your share.</h2>
        <p className="mt-2 max-w-[820px] text-[11px] leading-5 text-[#59676F]">The financial position is already established. Margin connected the case, tested the settlement and payout path, separated the five states, and kept the $6,300 open position visible inside the $42,800 baseline.</p>
      </div>
      <div className="grid gap-5 px-5 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="text-[10px] font-semibold text-[#7C8991]">Margin has already done</p>
          <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-[#59676F]">
            <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#315F89]" strokeWidth={2.4} />Established what the records support and what they do not.</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#315F89]" strokeWidth={2.4} />Separated the paid, offset, incomplete, unverified, and no-action states.</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#315F89]" strokeWidth={2.4} />Defined the owner, dependency, and closure test for every remaining item.</li>
          </ul>
        </div>
        <div className="rounded-[7px] border border-[#EBD1AE] bg-[#FFFBF5] px-4 py-4">
          <p className="text-[10px] font-semibold text-[#97662F]">Your share from this point</p>
          <p className="mt-2 text-[12px] font-semibold leading-5 text-[#5F5145]">You do not need to investigate the whole recovery again.</p>
          <p className="mt-1 text-[11px] leading-5 text-[#805D44]">Take only the customer-controlled steps below: confirm the ledger treatment, supply the missing receiving evidence, and record that the $1,500 no-action position is understood.</p>
          <p className="mt-3 border-t border-[#EBD9BF] pt-3 text-[10px] font-semibold leading-4 text-[#8D612F]">Margin owns the defined payout trace and follow-up.</p>
        </div>
      </div>
      <div className="border-t border-[#E7EEF2] px-5 py-4 sm:px-6"><p className="text-[10px] font-semibold text-[#7C8991]">The next handoff</p><p className="mt-1 text-[12px] font-semibold tracking-tight text-[#36404A]">Start with the defined item, not the whole account.</p><p className="mt-1 text-[11px] leading-5 text-[#6D797F]">The first owned action is the $4,200 payout trace. After that, the register shows exactly what returns to finance or operations and what closes with rationale.</p></div>
    </section>
  );
}

function WorkloadReliefBanner({ active = false }: { active?: boolean }) {
  return (
    <section className="mt-7 border-y border-[#DCE3E7] py-5 sm:py-6">
      <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#536A78]">Margin carried the load · {active ? "handoff active" : "handoff ready"}</p><h2 className="mt-2 text-[21px] font-semibold tracking-tight text-[#182026]">Margin has already done the heavy lifting.</h2></div>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#69777E]">Q1 position · $42,800 baseline</span>
      </div>
      <p className="mt-2 max-w-[900px] text-[12px] leading-5 text-[#59676F]">Margin review supports $31,400 paid and reconciled; $1,500 has no further action justified, and $4,200 remains unverified. The $6,300 open position includes $2,100 incomplete evidence; next steps remain pending and are not initiated.</p>
      <div className="mt-5 overflow-hidden border-y border-[#E4E9EC]">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-[#E4E9EC] py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7C8991] sm:grid-cols-[minmax(0,1fr)_110px_150px]"><span>Position disposition</span><span className="text-right">Amount</span><span className="hidden sm:block">Owner / state</span></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-[#EDF0F2] py-3 sm:grid-cols-[minmax(0,1fr)_110px_150px]"><p className="text-[11px] font-medium text-[#36404A]">Margin has settled</p><p className="text-right text-[15px] font-semibold tabular-nums tracking-tight text-[#26353D]">$31,400</p><p className="col-span-2 text-[10px] text-[#6D797F] sm:col-span-1">Paid, reconciled · Supported</p></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-[#EDF0F2] py-3 sm:grid-cols-[minmax(0,1fr)_110px_150px]"><p className="text-[11px] font-medium text-[#36404A]">Margin owns next</p><p className="text-right text-[15px] font-semibold tabular-nums tracking-tight text-[#26353D]">$4,200</p><p className="col-span-2 text-[10px] text-[#6D797F] sm:col-span-1">Awaiting authorization · Pending</p></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-[#EDF0F2] py-3 sm:grid-cols-[minmax(0,1fr)_110px_150px]"><p className="text-[11px] font-medium text-[#36404A]">Customer actions cover</p><p className="text-right text-[15px] font-semibold tabular-nums tracking-tight text-[#26353D]">Not aggregated</p><p className="col-span-2 text-[10px] text-[#6D797F] sm:col-span-1">2 items · Authority required</p></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_110px_150px]"><p className="text-[11px] font-medium text-[#36404A]">No action justified</p><p className="text-right text-[15px] font-semibold tabular-nums tracking-tight text-[#26353D]">$1,500</p><p className="col-span-2 text-[10px] text-[#6D797F] sm:col-span-1">Justified</p></div>
      </div>
      <p className="mt-4 text-[11px] font-semibold tracking-tight text-[#36404A]">Only two customer-authority items require internal action. They are pre-scoped and ready.</p>
    </section>
  );
}

function HandoffLane({ customer }: { customer: boolean }) {
  return (
    <section className="mt-8">
      <div className="border-t border-[#DCE3E7] pt-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#536A78]">{customer ? "Customer-authority items" : "Margin-owned follow-through"}</p>
        <h2 className="mt-2 text-[18px] font-semibold tracking-tight text-[#182026]">{customer ? "Requires internal authority — pre-scoped for you" : "Zero heavy lifting from you"}</h2>
        <p className="mt-1 max-w-[900px] text-[11px] leading-5 text-[#59676F]">{customer ? "Margin never edits your ERP or reaches into internal warehouse files. These two items are packaged so your team can act without re-investigating the case." : "Margin is assigned the defined work, subject to your customer authorization. You are not being asked to organize or investigate these items."}</p>
      </div>
      <div className="mt-4 divide-y divide-[#E4E9EC] border-y border-[#E4E9EC]">
        {customer ? <>
          <article className="grid gap-3 py-4 sm:grid-cols-[minmax(115px,0.24fr)_minmax(0,1fr)] sm:gap-6"><div><p className="text-[16px] font-semibold tabular-nums tracking-tight text-[#26353D]">$3,600</p><p className="mt-1 text-[10px] font-medium text-[#69777E]">Customer Finance</p></div><div><h3 className="text-[13px] font-semibold tracking-tight text-[#26353D]">Post reversal / offset adjustment in ledger</h3><dl className="mt-3 grid gap-x-5 gap-y-2 text-[10px] leading-4 sm:grid-cols-[125px_minmax(0,1fr)]"><dt className="font-semibold text-[#69777E]">Why it’s yours</dt><dd className="text-[#59676F]">Margin does not write to your general ledger. We isolated the exact offset and reversal trail so your controller can post the adjustment without re-investigating.</dd><dt className="font-semibold text-[#69777E]">Pre-packaged</dt><dd className="text-[#59676F]">Offset schedule + settlement reference for the $3,600 reversed or offset classification.</dd><dt className="font-semibold text-[#69777E]">Done when</dt><dd className="font-semibold text-[#36404A]">Ledger adjustment is confirmed before Q1 close.</dd></dl></div></article>
          <article className="grid gap-3 py-4 sm:grid-cols-[minmax(115px,0.24fr)_minmax(0,1fr)] sm:gap-6"><div><p className="text-[16px] font-semibold tabular-nums tracking-tight text-[#26353D]">$2,100</p><p className="mt-1 text-[10px] font-medium text-[#69777E]">Customer Operations</p></div><div><h3 className="text-[13px] font-semibold tracking-tight text-[#26353D]">Supply missing payout / receiving record</h3><dl className="mt-3 grid gap-x-5 gap-y-2 text-[10px] leading-4 sm:grid-cols-[125px_minmax(0,1fr)]"><dt className="font-semibold text-[#69777E]">Why it’s yours</dt><dd className="text-[#59676F]">This requires an internal or provider record outside Margin’s current read-only snapshot.</dd><dt className="font-semibold text-[#69777E]">Pre-packaged</dt><dd className="text-[#59676F]">Evidence request checklist for the $2,100 incomplete-evidence classification, covering payout detail and reimbursement support.</dd><dt className="font-semibold text-[#69777E]">Done when</dt><dd className="font-semibold text-[#36404A]">Source file is uploaded or the gap is formally accepted.</dd></dl></div></article>
        </> : <>
          <article className="grid gap-3 py-4 sm:grid-cols-[minmax(115px,0.24fr)_minmax(0,1fr)] sm:gap-6"><div><p className="text-[16px] font-semibold tabular-nums tracking-tight text-[#26353D]">$4,200</p><p className="mt-1 text-[10px] font-medium text-[#69777E]">Margin · Proposed</p></div><div><h3 className="text-[13px] font-semibold tracking-tight text-[#26353D]">Trace unverified payout &amp; follow up</h3><dl className="mt-3 grid gap-x-5 gap-y-2 text-[10px] leading-4 sm:grid-cols-[135px_minmax(0,1fr)]"><dt className="font-semibold text-[#69777E]">What Margin is assigned</dt><dd className="text-[#59676F]">Tracing reimbursement approvals against Amazon settlement disbursements and following up with the provider on missing payout links.</dd><dt className="font-semibold text-[#69777E]">Your involvement</dt><dd className="text-[#59676F]">None unless payout evidence fails to clear within 5 business days; escalation goes to Customer Finance with a complete trail.</dd><dt className="font-semibold text-[#69777E]">Done when</dt><dd className="font-semibold text-[#36404A]">Payout batch / cash arrival is verified or a documented exception is logged.</dd></dl></div></article>
          <article className="grid gap-3 py-4 sm:grid-cols-[minmax(115px,0.24fr)_minmax(0,1fr)] sm:gap-6"><div><p className="text-[16px] font-semibold tabular-nums tracking-tight text-[#26353D]">$1,500</p><p className="mt-1 text-[10px] font-medium text-[#69777E]">Margin · Review basis</p></div><div><h3 className="text-[13px] font-semibold tracking-tight text-[#26353D]">No action justified</h3><dl className="mt-3 grid gap-x-5 gap-y-2 text-[10px] leading-4 sm:grid-cols-[135px_minmax(0,1fr)]"><dt className="font-semibold text-[#69777E]">What Margin did</dt><dd className="text-[#59676F]">Documented the non-action rationale across reviewed Q1 records so auditors see a clean, intentional determination.</dd><dt className="font-semibold text-[#69777E]">Your involvement</dt><dd className="text-[#59676F]">None; reopens only if new supporting records surface.</dd><dt className="font-semibold text-[#69777E]">Complete</dt><dd className="font-semibold text-[#36404A]">Rationale retained.</dd></dl></div></article>
        </>}
      </div>
    </section>
  );
}

function AuthorityGuardrail() {
  return (
    <section className="mt-8 border-t-2 border-[#D4D8F0] py-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#656BA8]">Authority guardrail</p><h2 className="mt-2 text-[15px] font-semibold tracking-tight text-[#424A92]">The handoff does not transfer decision authority.</h2><p className="mt-2 max-w-[900px] text-[11px] leading-5 text-[#777A9B]">Margin may trace payout and assemble evidence within read-only scope. Ledger postings, internal record pulls, and external escalations remain strictly under your team’s authority.</p></div><div className="shrink-0 text-left sm:text-right"><p className="text-[10px] text-[#7C8991]">Customer-authority items</p><p className="mt-1 text-[17px] font-semibold text-[#5159A1]">Two scoped items</p></div></div></section>
  );
}

function ControlSummary({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#CFE3D5] bg-[#F8FBF8] px-5 py-5 sm:px-6"
        >
          <div className="mb-4 flex items-center gap-2 border-b border-[#DCEBDF] pb-4"><Check className="h-4 w-4 text-[#3F6B4E]" strokeWidth={1.9} /><h2 className="text-[14px] font-semibold tracking-tight text-[#2F553C]">Control remains visible</h2></div>
          <div className="space-y-3">
            <Field label="Margin-owned" value="$4,200 payout trace and follow-up" tone="cobalt" />
            <Field label="Customer-controlled" value="$3,600 ledger correction and $2,100 evidence supply" />
            <Field label="Preserve no-action rationale" value="$1,500 no-action position" tone="indigo" />
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function OwnershipNote({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6"
        >
          <div className="flex items-start gap-3"><ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#5A61B9]" strokeWidth={1.8} /><div><p className="text-[11px] text-[#656BA8]">Ownership boundary</p><p className="mt-2 text-[14px] font-semibold leading-5 tracking-tight text-[#424A92]">The next action is not left between finance, operations, Amazon, and the provider.</p></div></div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

function EmbeddedOwnershipControl() {
  return (
    <aside className="rounded-[8px] border border-[#DEDEDE] bg-white px-5 py-5 sm:px-6">
      <div className="mb-4 border-b border-[#EEEEEE] pb-4"><h2 className="text-[14px] font-semibold tracking-tight text-[#18191A]">Ownership control</h2><p className="mt-1 text-[11px] text-[#969797]">Responsibility is assigned without transferring decision authority.</p></div>
      <div className="space-y-4">
        <div><p className="text-[10px] font-semibold text-[#315F89]">Margin-owned</p><p className="mt-1 text-[11px] leading-4 text-[#555758]">$4,200 payout trace and follow-up</p></div>
        <div><p className="text-[10px] font-semibold text-[#8B5555]">Customer-controlled</p><p className="mt-1 text-[11px] leading-4 text-[#555758]">$3,600 ledger correction<br />$2,100 evidence supply</p></div>
        <div><p className="text-[10px] font-semibold text-[#5159A1]">Preserve no-action rationale</p><p className="mt-1 text-[11px] leading-4 text-[#555758]">$1,500 no-action position</p></div>
      </div>
    </aside>
  );
}

function EmbeddedAuthorityHandoff() {
  return (
    <aside className="rounded-[8px] border border-[#D4D8F0] bg-[#FAFAFF] px-5 py-5 sm:px-6">
      <div className="mb-4 border-b border-[#E5E6F6] pb-4"><h2 className="text-[14px] font-semibold tracking-tight text-[#424A92]">Authority and handoff</h2><p className="mt-1 text-[11px] text-[#777A9B]">The register defines responsibility before approval is requested.</p></div>
      <p className="text-[12px] leading-5 text-[#777A9B]">Margin may trace the payout and follow up within the agreed scope.</p>
      <p className="mt-3 text-[12px] leading-5 text-[#777A9B]">Escalation, ledger changes, source-record supply, and any customer commitment remain customer-controlled.</p>
      <p className="mt-3 text-[11px] font-semibold leading-5 tracking-tight text-[#5159A1]">No action proceeds beyond the agreed authority boundary.</p>
    </aside>
  );
}

function EmbeddedActionWorkspace() {
  const flow = useDemoFlow();
  const assigned = flow.actions.assigned;

  return (
    <main className="h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]">
      <div className="h-full min-h-0 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[1120px]">
          <header className="border-b border-[#E4E4E4] pb-5">

            <div className="mb-1 text-[11px] font-medium tracking-tight text-[#4D4F50]">{flow.caseFile.title} · $42,800 baseline · {flow.caseFile.entity} · {flow.caseFile.marketplace}</div>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[23px] font-semibold leading-tight tracking-tight text-[#18191A] sm:text-[29px]">Action register</h1></div><span className="text-[11px] font-semibold tracking-tight text-[#315F89]">{assigned ? "Handoff active" : "Handoff ready"}</span></div>
          </header>

          <p className="mt-3 max-w-[900px] text-[11px] leading-5 text-[#77797A]">Margin has established the position and separated the supported, unresolved, offset, incomplete, and closed states. You do not need to reconstruct the case again; this page shows the small, defined share of work that remains.</p>
          <p className="mt-4 max-w-[900px] text-[15px] font-semibold leading-6 tracking-tight text-[#27333A]">The investigation is separated into work Margin owns, work your team must authorize and work is not currently pursued.</p>
          <WorkloadReliefBanner active={assigned} />
          <HandoffLane customer={false} />
          <div className="my-8 border-y border-[#E5EAED] py-6"><p className="max-w-[800px] text-[19px] font-semibold leading-7 tracking-tight text-[#26353D]">Your team is not being asked to re-investigate the case.</p><p className="mt-2 max-w-[860px] text-[12px] leading-5 text-[#59676F]">Margin has isolated the financial consequence, prepared the evidence and left only the authority-bound actions with your team.</p></div>
          <HandoffLane customer />
          <AuthorityGuardrail />
          <div className="mt-5 border-t border-[#DCE3E7] py-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C8991]">Handoff plan {assigned ? "activated" : "ready"}</p><div className="mt-3 grid gap-2 text-[10px] font-medium text-[#59676F] sm:grid-cols-3"><p>5-day payout trace → Margin</p><p>Ledger adjustment brief → Customer Finance</p><p>Evidence request brief → Customer Operations</p></div><p className="mt-3 text-[10px] leading-4 text-[#7C8991]">Records Margin’s 5-day payout trace on $4,200 as planned and lists two scoped briefs for Customer Finance ($3,600) and Customer Operations ($2,100).</p><div className="mt-4"><SceneCursorTarget scene={6} targetId="action-register" label="Confirm Handoff & Activate Plan →" completeLabel="Handoff plan activated" /></div></div>
        </div>
      </div>
    </main>
  );
}

export default function DemoSceneSix({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const flow = useDemoFlow();

  const complete = embedded ? flow.actions.assigned : true;

  if (embedded) return <EmbeddedActionWorkspace />;

  return (
    <main className={embedded ? "demo-tests-google-sans h-full min-h-0 w-full overflow-hidden bg-[#FAFAFA] text-[#18191A]" : "demo-tests-google-sans min-h-screen overflow-x-hidden bg-white px-3 py-3 text-[#18191A] sm:px-6 sm:py-6 lg:px-10 lg:py-10"}>
      <section className={embedded ? "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#FAFAFA]" : "relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1420px] flex-col overflow-hidden rounded-[16px] bg-[#FAFAFA] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-5rem)]"}>
        {!embedded && <Navbar />}
        {!embedded && <SceneFlowControls current={6} />}
        <div className={embedded ? "min-h-0 flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10" : "min-h-[calc(100vh-68px)] flex-1 overflow-y-auto bg-[#FBFBFB] px-5 py-7 sm:px-8 lg:px-10"}>
          <div className="mx-auto w-full max-w-[1120px]">
            <RegisterHeader complete={complete} reducedMotion={reducedMotion} context={`${flow.caseFile.title} · $${flow.caseFile.reportedAmount.toLocaleString()} baseline · ${flow.caseFile.entity} · ${flow.caseFile.marketplace}`} />
            <p className="mt-3 max-w-[900px] text-[11px] leading-5 text-[#77797A]">Margin has established the position and separated the supported, unresolved, offset, incomplete, and closed states. You do not need to reconstruct the case again; this page shows the small, defined share of work that remains.</p>
            <p className="mt-4 max-w-[900px] text-[15px] font-semibold leading-6 tracking-tight text-[#27333A]">The investigation is separated into work Margin owns, work your team must authorize and work is not currently pursued.</p>
            <WorkloadReliefBanner active={complete} />
            <HandoffLane customer={false} />
            <div className="my-8 border-y border-[#E5EAED] py-6"><p className="max-w-[800px] text-[19px] font-semibold leading-7 tracking-tight text-[#26353D]">Your team is not being asked to re-investigate the case.</p><p className="mt-2 max-w-[860px] text-[12px] leading-5 text-[#59676F]">Margin has isolated the financial consequence, prepared the evidence and left only the authority-bound actions with your team.</p></div>
            <HandoffLane customer />
            <AuthorityGuardrail />
            <div className="mt-5 border-t border-[#DCE3E7] py-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C8991]">Handoff plan ready</p><div className="mt-3 grid gap-2 text-[10px] font-medium text-[#59676F] sm:grid-cols-3"><p>5-day payout trace → Margin</p><p>Ledger adjustment brief → Customer Finance</p><p>Evidence request brief → Customer Operations</p></div><p className="mt-3 text-[10px] leading-4 text-[#7C8991]">Records Margin’s 5-day payout trace on $4,200 as planned and lists two scoped briefs for Customer Finance ($3,600) and Customer Operations ($2,100).</p><div className="mt-4"><SceneCursorTarget scene={6} targetId="action-register" label="Confirm Handoff & Activate Plan →" completeLabel="Handoff plan activated" /></div></div>
          </div>
        </div>
      </section>
    </main>
  );
}
