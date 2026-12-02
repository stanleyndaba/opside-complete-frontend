import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScaledDemoStage } from "@/components/landing/ScaledDemoStage";
import RecoveryWorkspace from "@/pages/RecoveryWorkspace";
import { AccuracyGraphContent } from "@/pages/AccuracyGraph";

interface LandingAuditCtaProps {
  onAuditCta: (location: string) => void;
}

const pathOptions = [
  {
    label: "01 / DEFINED ENGAGEMENT",
    title: "Defined Financial Investigation",
    subtitle: "For one bounded financial question with a clear evidence boundary and an agreed next action.",
    copy: "",
    itemHeading: "Best suited to",
    items: ["One account, period or exposure where Margin can carry defined investigation and authorised follow-through."],
    cta: "Review the scope",
    ctaLocation: "homepage_recover_once",
  },
  {
    label: "02 / FINANCIAL CONTROL PILOT",
    title: "Financial Control Pilot",
    subtitle: "For recurring financial responsibility that needs a repeatable examination, ownership and reconciliation process.",
    copy: "",
    itemHeading: "Best suited to",
    items: ["A defined operating standard for exceptions, evidence, approvals, actions and verified outcomes."],
    cta: "Review the scope",
    ctaLocation: "homepage_control_pilot",
  },
  {
    label: "03 / ONGOING FINANCIAL CONTROL",
    title: "Ongoing Financial Workspace",
    subtitle: "For businesses that need established financial context, ownership and closure tracking to continue over time.",
    copy: "",
    itemHeading: "Best suited to",
    items: ["Recurring evidence continuity, action tracking, reconciliation and visible unresolved work."],
    cta: "Review the scope",
    ctaLocation: "homepage_recovery_workspace",
  },
];

function LandingResponsiveCopy({ desktop, mobile }: { desktop: string; mobile: string }) {
  return <>
    <span className="landing-copy-desktop">{desktop}</span>
    <span className="landing-copy-mobile">{mobile}</span>
  </>;
}

const revealProps = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-48px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

function DirectMountedPreview({ children, designHeight }: { children: React.ReactNode; designHeight: number }) {
  return (
    <div className="relative h-auto min-h-0 overflow-y-auto overscroll-contain rounded-none border-0 bg-transparent shadow-none sm:h-[min(600px,62vw)] sm:min-h-[320px] sm:rounded-[10px] sm:border sm:border-[#C9D9E1] sm:bg-[#E7E9EB] sm:shadow-[0_10px_30px_rgba(37,49,58,0.09)]">
      <ScaledDemoStage designWidth={1180} designHeight={designHeight}>
        {children}
      </ScaledDemoStage>
    </div>
  );
}

export const RecoveryOfferSection: React.FC<LandingAuditCtaProps> = ({ onAuditCta }) => (
  <section className="audit-routing-section relative bg-white py-10 sm:py-10 md:py-10">
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-12">
      <div className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:gap-10">
        <motion.div {...revealProps} className="audit-routing-copy order-1 max-w-[780px] lg:order-1 lg:max-w-[560px]">
          <p className="landing-section-eyebrow font-google-sans text-[11px] font-semibold tracking-tight text-[#245BFF]">Choose the work the position justifies</p>
          <h2 className="font-lora text-[34px] leading-[1.02] tracking-[-0.045em] text-[#182026] sm:text-[36px] md:text-[42px]" style={{ fontWeight: 400 }}>Start with one financial question. Commit only to the responsibility it requires.</h2>
          <p className="audit-routing-body mt-4 max-w-[780px] text-[15px] leading-7 tracking-[-0.01em] text-[#4D5B66] md:text-[15px] md:leading-7">Not every financial question needs the same level of investigation or ongoing control. Margin begins by establishing what the available records support, then scopes the work according to the evidence required, the complexity involved and the responsibility you want Margin to carry.</p>
          <p className="audit-routing-lead mt-4 max-w-[780px] font-lora text-[20px] leading-[1.1] tracking-[-0.03em] text-[#52616A] sm:text-[19px]" style={{ fontWeight: 400 }}>Read-only to begin. Start with the evidence, then commit only to the work it justifies.</p>
          <p className="mt-3 max-w-[780px] text-[15px] font-semibold leading-7 tracking-[-0.01em] text-[#182026] md:text-[15px] md:leading-7">No paid engagement begins until the scope, ownership boundary, deliverable, dependencies, timeline and fee are clear.</p>
        </motion.div>

        <motion.div {...revealProps} transition={{ ...revealProps.transition, delay: 0.12 }} className="relative order-2 lg:order-2">
          <DirectMountedPreview designHeight={980}>
            <RecoveryWorkspace embedded contentOnly />
          </DirectMountedPreview>
        </motion.div>
      </div>

    </div>
  </section>
);

export const RecoveryOfferSectionDuplicate: React.FC<LandingAuditCtaProps> = ({ onAuditCta }) => (
  <section className="enterprise-routing-section relative bg-white py-10 sm:py-10 md:py-10" aria-labelledby="recovery-audit-duplicate-title">
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-12">
      <div className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-10">
        <motion.div {...revealProps} transition={{ ...revealProps.transition, delay: 0.12 }} className="relative order-2 lg:order-1">
          <DirectMountedPreview designHeight={900}>
            <AccuracyGraphContent />
          </DirectMountedPreview>
        </motion.div>
        <motion.div {...revealProps} className="enterprise-routing-copy order-1 max-w-[780px] lg:order-2">
          <p className="landing-section-eyebrow font-google-sans text-[11px] font-semibold tracking-tight text-[#245BFF]">Keep financial work accountable over time</p>
          <h2 id="recovery-audit-duplicate-title" className="font-lora text-[34px] leading-[1.02] tracking-[-0.045em] text-[#182026] sm:text-[36px] md:text-[46px]" style={{ fontWeight: 400 }}>Make every resolved discrepancy easier to account for next time.</h2>
          <p className="mt-4 max-w-[780px] text-[15px] leading-7 tracking-[-0.01em] text-[#182026] md:text-[15px] md:leading-7">Margin preserves established evidence, prior decisions, linked financial events and verified outcomes so later investigations can build on what is already known. It can compare new activity against previously examined events, identify recurring patterns and distinguish a genuinely new discrepancy from a timing difference, reversal or previously resolved item.</p>
          <p className="mt-3 max-w-[780px] font-lora text-[20px] leading-[1.1] tracking-[-0.03em] text-[#52616A] sm:text-[19px]" style={{ fontWeight: 400 }}>Each examination adds to the record of what has been established, reducing the need to reconstruct the same financial history repeatedly.</p>
          <Link to="/sales" className="landing-action-cta landing-pressable mt-5 inline-flex h-11 items-center rounded-[3px] bg-[#F05A3C] px-6 text-[13px] font-bold text-white shadow-[0_18px_48px_rgba(240,90,60,0.24)] transition-colors hover:bg-[#D9472D]">Discuss a Defined Responsibility Scope <ChevronRight className="h-4 w-4" /></Link>
        </motion.div>
      </div>
    </div>
  </section>
);

const enterpriseOnboardingStages = [
  {
    period: "Day 1",
    title: "Agree what Margin is responsible for.",
    body: "Margin confirms the engagement scope, required records, access permissions, operating owners and approval boundaries. Your team starts with a defined examination and responsibility structure rather than an open-ended implementation.",
  },
  {
    period: "Days 1–5",
    title: "Examine the initial position",
    body: "Margin examines the available records, traces material discrepancies and separates explained activity from unresolved exposure. The initial findings identify the evidence gaps, supported actions and decisions requiring your team&apos;s attention.",
  },
  {
    period: "By Day 25",
    title: "Build the agreed workflow",
    body: "The agreed workflow is established: supported recovery actions are progressing through authorized stages, unresolved exceptions have owners and next steps, and reconciled items are documented. Leadership can inspect the position and monitor outstanding dependencies without personally coordinating each case.",
  },
];

export const EnterpriseOnboardingSection: React.FC<LandingAuditCtaProps> = ({ onAuditCta }) => (
  <section className="enterprise-onboarding-section relative overflow-hidden bg-white py-12 sm:py-14 md:py-20" aria-labelledby="enterprise-onboarding-title">
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-12">
      <motion.div {...revealProps} className="max-w-[850px]">
        <p className="landing-section-eyebrow font-google-sans text-[11px] font-semibold tracking-tight text-[#245BFF]">A defined operating relationship</p>
        <h2 id="enterprise-onboarding-title" className="font-lora text-[34px] leading-[1.02] tracking-[-0.045em] text-[#182026] sm:text-[46px] md:text-[60px]" style={{ fontWeight: 400 }}>Know exactly what Margin will own before you commit.</h2>
          <p className="mt-5 max-w-[780px] text-[16px] leading-7 tracking-[-0.01em] text-[#182026] md:text-[18px] md:leading-8"><LandingResponsiveCopy desktop={'Before paid work begins, Margin and the customer agree the financial question, coverage boundary, available records, ownership model, approval points, dependencies, deliverable and closure condition. A control pilot may operate over an agreed 30–45 day period; other engagements are timed to the responsibility and evidence required.'} mobile={'Before paid work begins, Margin and the customer agree the financial question, coverage boundary, available records, ownership model, approval points, dependencies, deliverable and closure condition. A control pilot may operate over an agreed 30–45 day period; other engagements are timed to the responsibility and evidence required.'} /></p>
          <p className="mt-4 max-w-[780px] text-[15px] leading-7 text-[#4D5B66] md:text-[16px] md:leading-8"><LandingResponsiveCopy desktop={'Your team provides authorized records, access, context and approvals. Margin owns the agreed investigation, evidence trail, follow-through and outcome verification within scope. At the agreed cadence, you receive the established position, evidence gaps, decisions, dependencies and verified outcomes—without coordinating every case or rebuilding the financial history.'} mobile={'Your team provides authorized records, access, context and approvals. Margin owns the agreed investigation, evidence trail, follow-through and outcome verification within scope. At the agreed cadence, you receive the established position, evidence gaps, decisions, dependencies and verified outcomes—without coordinating every case or rebuilding the financial history.'} /></p>
      </motion.div>

      <div className="mt-10 overflow-x-auto pb-4 [scrollbar-width:thin] md:mt-14">
        <div className="relative grid min-w-[930px] grid-cols-3 gap-5 md:gap-8">
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-[18px] hidden h-px bg-[#B8C5CC] md:block" aria-hidden="true" />
          {enterpriseOnboardingStages.map((stage, index) => (
            <motion.article key={stage.period} {...revealProps} transition={{ ...revealProps.transition, delay: index * 0.1 }} className="relative pt-12">
              <div className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#7A8994] bg-[#F6F8F9] font-mono text-[11px] font-semibold text-[#182026]">0{index + 1}</div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-tight text-[#5E6D76]">{stage.period}</p>
              <h3 className="mt-3 max-w-[300px] font-lora text-[27px] leading-[1.05] tracking-[-0.035em] text-[#182026] sm:text-[32px]" style={{ fontWeight: 400 }}>{stage.title}</h3>
              <p className="mt-4 max-w-[350px] text-[14px] leading-6 text-[#4D5B66] md:text-[15px] md:leading-7">{stage.body}</p>
            </motion.article>
          ))}
        </div>
      </div>

      <motion.div {...revealProps} className="mt-5 max-w-[900px] border-l-2 border-[#AABAC3] pl-5 md:mt-8">
        <p className="text-[14px] font-semibold leading-6 text-[#182026] md:text-[15px]"><LandingResponsiveCopy desktop={"Margin does not accept an undefined financial problem and improvise ownership. The agreed scope records what is known, what is missing, what Margin owns, what requires approval and what must be true before the matter can close."} mobile={"Margin does not accept an undefined financial problem and improvise ownership. The agreed scope records what is known, what is missing, what Margin owns, what requires approval and what must be true before the matter can close."} /></p>
        <p className="mt-1 text-[14px] leading-6 text-[#4D5B66] md:text-[15px] md:leading-7"><LandingResponsiveCopy desktop={"A control pilot may establish a recurring operating cadence over 30–45 days. Amazon response times and payment timing remain visible dependencies—not hidden assumptions—and no unsupported recovery or guaranteed Amazon decision is implied."} mobile={"A control pilot may establish a recurring operating cadence over 30–45 days. Amazon response times and payment timing remain visible dependencies—not hidden assumptions—and no unsupported recovery or guaranteed Amazon decision is implied."} /></p>
      </motion.div>

      <motion.div {...revealProps} className="mt-8 md:mt-10">
        <Button onClick={() => onAuditCta("enterprise_onboarding_timeline")} className="landing-action-cta landing-pressable h-11 rounded-[3px] bg-[#F05A3C] px-6 text-[13px] font-bold text-white shadow-[0_18px_48px_rgba(240,90,60,0.24)] transition-colors hover:bg-[#D9472D]">Discuss a Defined Responsibility Scope <ChevronRight className="h-4 w-4" /></Button>
      </motion.div>
    </div>
  </section>
);

export const RecoveryRoutingSection: React.FC<LandingAuditCtaProps> = ({ onAuditCta }) => {
    const [activePath, setActivePath] = useState<number | null>(null);
  
    return (
    <section className="recovery-routing-section relative bg-white py-10 sm:py-10 md:py-14" aria-labelledby="recovery-routing-title">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-12">
        <motion.div {...revealProps} className="routing-copy max-w-[760px]">
          <p className="landing-section-eyebrow font-google-sans text-[11px] font-semibold tracking-tight text-[#245BFF]">The position determines the next step</p>
          <h2 id="recovery-routing-title" className="font-lora text-[34px] leading-[1.02] tracking-[-0.045em] text-[#182026] sm:text-[44px] md:text-[58px]" style={{ fontWeight: 400 }}>Start with the financial position. Choose only the responsibility it justifies.</h2>
          <p className="mt-5 max-w-[720px] text-[15px] leading-7 text-[#182026] md:text-[17px] md:leading-8">The Initial Financial Position Review establishes what the available records support, what remains unresolved and whether further responsibility is justified. From there, Margin may recommend a defined investigation, a complex examination, a control pilot, additional evidence or no further action.</p>
        </motion.div>
        <div className="mt-12 flex flex-col gap-4 md:mt-16 lg:flex-row" onMouseLeave={() => setActivePath(null)}>
          {pathOptions.map((option, index) => {
            const cardBackground = index === 0
              ? '/assets/recover-once-card-background.png'
              : index === 1
                ? '/assets/control-pilot-card-background-b.png'
                : '/assets/ongoing-control-card-background.png';
            const backgroundStyle = {
              backgroundImage: `linear-gradient(rgba(8, 12, 24, 0.28), rgba(8, 12, 24, 0.28)), url(${cardBackground})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            };
            
            return (
            <motion.div key={option.label} {...revealProps} transition={{ ...revealProps.transition, delay: index * 0.08 }} onMouseEnter={() => setActivePath(index)} animate={{ flexGrow: activePath === null ? 1 : activePath === index ? 1.14 : 0.86 }} style={backgroundStyle} className={`relative flex h-full flex-col rounded-[8px] p-7 text-white transition-[filter,opacity] duration-500 will-change-[filter,opacity] sm:p-9 md:p-10 lg:min-w-0 lg:flex-1 ${activePath !== null && activePath !== index ? "lg:blur-[2.5px] lg:opacity-55" : "lg:blur-0 lg:opacity-100"}`}>
              <p className="routing-card-label font-mono text-[11px] font-semibold uppercase tracking-tight text-white">{option.label}</p>
              <h3 className="routing-card-heading mt-6 font-lora text-[29px] leading-[1.04] tracking-[-0.04em] text-white sm:text-[36px] md:text-[42px]" style={{ fontWeight: 500 }}>{option.title}</h3>
              <p className="routing-card-subtitle mt-5 max-w-[520px] font-lora text-[19px] leading-[1.16] tracking-[-0.03em] text-[#FFFDF9] sm:text-[22px]">{option.subtitle}</p>
              <div className="mt-8 border-y border-white/25">
                <p className="routing-card-item-heading py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">{option.itemHeading}</p>
                <div className="grid gap-0">
                  {option.items.map((item) => (
                    <div key={item} className="routing-card-item flex items-start gap-2 border-t border-white/25 py-4 text-[12px] leading-6 text-white sm:pr-4 md:text-[13px]">
                      <Check className="routing-card-item-icon mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto pt-10">
                <Button onClick={() => onAuditCta(option.ctaLocation)} className="routing-card-button inline-flex h-12 min-w-0 w-full max-w-full items-center justify-center whitespace-nowrap rounded-[6px] bg-white px-2 text-center text-[11px] font-semibold leading-5 text-[#312E81] shadow-sm hover:bg-[#F1F0FF] sm:w-auto sm:px-6 sm:text-[14px]">
                  {option.cta}<ChevronRight className="ml-2 h-4 w-4 text-[#312E81]" />
                </Button>
              </div>
            </motion.div>
          )})}
        </div>
        <motion.div {...revealProps} className="routing-note mt-9 border-l-2 border-[var(--margin-border)] pl-5">
          <p className="text-[15px] font-semibold tracking-[-0.02em] text-[#182026]">First establish what the records support. Then commit only to the responsibility the evidence justifies.</p>
          <p className="mt-2 text-[14px] leading-6 text-[#182026]">The review does not force a recovery engagement. Its findings determine whether defined investigation, complex examination, a control pilot, ongoing workspace, more evidence or no further action is appropriate.</p>
        </motion.div>
      </div>
    </section>
  );
};
