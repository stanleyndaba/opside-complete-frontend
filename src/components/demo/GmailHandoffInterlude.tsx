import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Inbox,
  Mail,
  Menu,
  MoreHorizontal,
  MousePointer2,
  Paperclip,
  PenLine,
  Search,
  Settings,
  Star,
  Trash2,
  Video,
} from "lucide-react";

const message = {
  sender: "Amazon Seller Support",
  address: "seller-support@amazon.com",
  subject: "Amazon reimbursement case response — Case 1842",
  date: "May 9, 2026, 11:16 AM",
};

function GmailSidebar() {
  return (
    <aside className="hidden w-[190px] shrink-0 border-r border-[#e0e3e7] bg-[#f8f9fc] sm:block">
      <div className="flex h-[54px] items-center gap-2 px-4 text-[18px] font-normal tracking-[-0.04em] text-[#202124]">
        <img src="/gmailicon.png" alt="Gmail" className="h-6 w-6 object-contain" />
        Gmail
      </div>
      <button type="button" className="ml-3 mt-1 flex h-10 items-center gap-2 rounded-[17px] bg-[#c2e7ff] px-4 text-[11px] font-medium text-[#202124] shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
        <PenLine className="h-4 w-4" strokeWidth={2} />
        Compose
      </button>
      <div className="mt-4 pr-3">
        {[{ icon: Inbox, label: "Inbox", count: "4,466", active: true }, { icon: Star, label: "Starred" }, { icon: Clock3, label: "Snoozed" }, { icon: Mail, label: "Sent" }, { icon: FileText, label: "Drafts", count: "5" }].map(({ icon: Icon, label, count, active }) => (
          <div key={label} className={`flex h-8 items-center gap-2.5 rounded-r-full px-3 text-[11px] ${active ? "bg-[#dcebff] font-semibold text-[#202124]" : "text-[#3c4043]"}`}>
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="min-w-0 flex-1 truncate">{label}</span>
            {count ? <span className="text-[10px] text-[#5f6368]">{count}</span> : null}
          </div>
        ))}
        <div className="flex h-8 items-center gap-2.5 rounded-r-full px-3 text-[11px] text-[#3c4043]"><ChevronDown className="h-4 w-4" />More</div>
      </div>
      <div className="mt-5 border-t border-[#e3e6e9] px-4 pt-4 text-[11px] text-[#3c4043]">Labels <span className="float-right text-[17px] leading-3">+</span></div>
    </aside>
  );
}

function GmailToolbar({ opened }: { opened: boolean }) {
  return (
    <>
      <header className="flex h-[48px] items-center gap-3 border-b border-[#e5e7ea] px-3 sm:h-[54px] sm:px-4">
        <Menu className="h-4 w-4 shrink-0 text-[#5f6368] sm:hidden" />
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[#e9eef6] px-3 py-2 text-[#3c4043] sm:max-w-[470px] sm:px-4">
          <Search className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span className="min-w-0 flex-1 truncate text-[11px]">seller central</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
        </div>
        <CircleHelp className="hidden h-4 w-4 shrink-0 text-[#4b5358] sm:block" strokeWidth={1.8} />
        <Settings className="hidden h-4 w-4 shrink-0 text-[#4b5358] sm:block" strokeWidth={1.8} />
        <span className="h-7 w-7 shrink-0 rounded-full bg-[#dce9ff]" />
      </header>
      <div className="flex h-[42px] items-center gap-3 border-b border-[#e5e7ea] px-3 text-[#4b5358] sm:px-4">
        <span className="flex h-7 items-center rounded-[5px] border border-[#9aa7b5] bg-white text-[10px]"><span className="bg-[#d8e7ff] px-3 py-1.5 font-medium">Mail</span><span className="hidden border-l border-[#b8bec5] px-3 py-1.5 sm:block">Conversations</span></span>
        <span className="hidden items-center gap-1 rounded-[6px] border border-[#aab2ba] bg-white px-2.5 py-1.5 text-[10px] sm:flex">From <ChevronDown className="h-3 w-3" /></span>
        <span className="hidden items-center gap-1 rounded-[6px] border border-[#aab2ba] bg-white px-2.5 py-1.5 text-[10px] sm:flex">Has attachment <ChevronDown className="h-3 w-3" /></span>
        <span className="ml-auto text-[10px] text-[#6b7378]">{opened ? "1 of 4,466" : "1–20 of 4,466"}</span>
      </div>
    </>
  );
}

function GmailList({ onOpen }: { onOpen: () => void }) {
  const rows = [
    { sender: "Amazon Seller Support", subject: "Amazon reimbursement case response — Case 1842", preview: "Evidence request and approved amount", active: true },
    { sender: "Finance Operations", subject: "Q1 reimbursement review notes", preview: "Settlement and payout records", active: false },
    { sender: "Amazon Seller Support", subject: "Re: FBA inventory reimbursement — Q1", preview: "Case history and response received", active: false },
    { sender: "Margin team", subject: "Evidence boundary confirmed", preview: "Read-only examination started", active: false },
  ];
  return (
    <div className="divide-y divide-[#e1e5e8]">
      {rows.map((row, index) => (
        <button key={row.sender + row.subject} type="button" onClick={index === 0 ? onOpen : undefined} className={`flex w-full items-center gap-2 px-3 py-3 text-left transition-colors sm:gap-3 sm:px-4 ${index === 0 ? "bg-[#f6f9fe] hover:bg-[#eaf2ff]" : "bg-white"}`} data-demo-target={index === 0 ? "gmail-open-amazon-case" : undefined}>
          <span className="h-3.5 w-3.5 shrink-0 rounded-[2px] border border-[#a7afb5]" />
          <Star className="h-3.5 w-3.5 shrink-0 text-[#9aa2a7]" strokeWidth={1.6} />
          <span className={`w-[112px] shrink-0 truncate text-[10px] sm:w-[160px] sm:text-[11px] ${row.active ? "font-semibold text-[#202124]" : "text-[#4a5359]"}`}>{row.sender}</span>
          <span className="min-w-0 flex-1 truncate text-[10px] text-[#4a5359] sm:text-[11px]"><strong className={row.active ? "font-semibold text-[#202124]" : "font-normal"}>{row.subject}</strong> <span className="hidden text-[#7a8389] sm:inline">— {row.preview}</span></span>
          {index === 0 ? <span className="hidden shrink-0 rounded-full bg-[#e8f0fe] px-2 py-0.5 text-[9px] font-semibold text-[#3568a8] sm:inline">Evidence</span> : null}
        </button>
      ))}
    </div>
  );
}

function GmailOpenedMessage() {
  return (
    <article className="mx-auto max-w-[850px] px-4 py-5 sm:px-8 sm:py-7" aria-label="Opened Amazon evidence message">
      <div className="mb-5 flex items-center gap-3 border-b border-[#e5e7ea] pb-4">
        <button type="button" className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d8dde2] text-[#5f6368]" aria-label="Back to inbox">←</button>
        <span className="text-[10px] text-[#6b7378]">Inbox / Amazon correspondence</span>
        <div className="ml-auto flex items-center gap-2 text-[#6b7378]"><Archive className="h-4 w-4" /><Trash2 className="h-4 w-4" /><MoreHorizontal className="h-4 w-4" /></div>
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0"><h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[#202124] sm:text-[20px]">{message.subject}</h2><p className="mt-2 text-[11px] text-[#6b7378]">From <span className="font-semibold text-[#3c4043]">{message.sender}</span> &lt;{message.address}&gt;</p></div>
        <span className="shrink-0 text-[10px] text-[#6b7378]">{message.date}</span>
      </div>
      <div className="mt-5 rounded-[9px] border border-[#d8e3e8] bg-[#f8fafb] p-4 sm:p-5">
        <div className="flex flex-wrap gap-2 text-[10px]"><span className="rounded-full bg-[#e8f0fe] px-2 py-1 font-semibold text-[#3568a8]">Amazon case record</span><span className="rounded-full bg-[#f1f3f4] px-2 py-1 text-[#5f6368]">Case 1842</span><span className="rounded-full bg-[#f1f3f4] px-2 py-1 text-[#5f6368]">Action required</span></div>
        <p className="mt-4 text-[12px] leading-5 text-[#4d5b66]">Hello Example Holdings Inc.,</p>
        <p className="mt-3 text-[12px] leading-5 text-[#4d5b66]">We reviewed the reimbursement request for the Q1 period. The case records show an approved amount of <strong className="font-semibold text-[#202124]">$8,400</strong>. Please provide the supporting receiving and settlement records so the financial treatment can be verified.</p>
        <div className="mt-4 border-l-2 border-[#8ab4f8] pl-3 text-[11px] leading-5 text-[#4d5b66]">Requested records: receiving evidence, case history, settlement detail, and payout confirmation.</div>
        <p className="mt-4 text-[12px] leading-5 text-[#4d5b66]">The reported recovery remains subject to evidence review. This message confirms the case response; it does not establish that the amount was paid and reconciled.</p>
        <p className="mt-4 text-[12px] leading-5 text-[#4d5b66]">Thank you,<br /><strong className="font-semibold text-[#202124]">Amazon Seller Support</strong></p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-[8px] border border-[#d8e3e8] bg-white px-3 py-2 text-[10px] text-[#5f6d76]"><Paperclip className="h-3.5 w-3.5" /> 4 linked records referenced <span className="ml-auto font-semibold text-[#3568a8]">Ready for evidence chain</span></div>
    </article>
  );
}

export function GmailHandoffInterlude({ onComplete, playing, duration = 9000 }: { onComplete: () => void; playing: boolean; duration?: number }) {
  const reduceMotion = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => { if (playing) setElapsed((value) => value + 100); }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!opened && elapsed >= (reduceMotion ? 800 : 2200)) setOpened(true);
  }, [elapsed, opened, reduceMotion]);

  useEffect(() => {
    if (opened && elapsed >= duration + (reduceMotion ? 0 : 2200)) onComplete();
  }, [duration, elapsed, onComplete, opened, reduceMotion]);

  const cursorPhase = reduceMotion || elapsed >= 1400 ? "selected" : elapsed >= 350 ? "moving" : "idle";
  return (
    <div className="relative h-full min-h-[520px] bg-white" aria-label="Gmail evidence source handoff">
      <AnimatePresence mode="wait" initial={false}>
        {!opened ? (
          <motion.div key="gmail-list" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.35 }} className="h-full">
            <div className="flex h-full min-h-[520px] overflow-hidden bg-white font-sans text-[#292530]">
              <div className="flex w-[48px] shrink-0 flex-col items-center border-r border-[#e0e3e7] bg-[#f7f8fc] pt-4 sm:w-[58px]"><Menu className="mb-5 h-4 w-4 text-[#4b5358]" /><div className="relative mb-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#d6e8ff] text-[#1a73e8]"><Mail className="h-4 w-4" /><span className="absolute -right-1 -top-1 rounded-full bg-[#b3261e] px-1 text-[8px] font-bold leading-3 text-white">99+</span></div><div className="flex flex-col items-center gap-5 text-[9px] text-[#4b5358]"><span><Mail className="h-4 w-4" /></span><span><Video className="h-4 w-4" /></span></div></div>
              <GmailSidebar />
              <main className="min-w-0 flex-1"><GmailToolbar opened={false} /><GmailList onOpen={() => setOpened(true)} /></main>
            </div>
            <motion.span aria-hidden="true" animate={cursorPhase === "idle" ? { left: "17%", top: "105%" } : cursorPhase === "moving" ? { left: "59%", top: "44%" } : { left: "59%", top: "47%" }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)]"><MousePointer2 className="h-7 w-7 fill-white stroke-[1.8] sm:h-9 sm:w-9" /></motion.span>
          </motion.div>
        ) : (
          <motion.div key="gmail-opened" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }} className="h-full overflow-y-auto"><div className="flex min-h-[520px] overflow-hidden bg-white font-sans text-[#292530]"><div className="hidden w-[48px] shrink-0 border-r border-[#e0e3e7] bg-[#f7f8fc] sm:block" /><main className="min-w-0 flex-1"><GmailToolbar opened /><GmailOpenedMessage /></main></div></motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
