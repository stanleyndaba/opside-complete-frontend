import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  ArrowLeft,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Flag,
  Folder,
  Inbox,
  Mail,
  Menu,
  MoreHorizontal,
  Paperclip,
  PenLine,
  Reply,
  Search,
  Settings,
  Star,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { DEMO_AUTO_PLAYBACK_ENABLED } from "@/components/demo/DemoFlowContext";
import { YouCursor as MousePointer2 } from "@/components/demo/YouCursor";

const originalInboxMessages = [
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19822888381] Inventory lost in FBA warehouse", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19823932021] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19823788511] Inventory lost in FBA warehouse — To contact us again", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19822888381] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19823932021] Inventory lost in FBA warehouse — To contact us again", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19823788511] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19823788511] *Your Case Resolved* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19822888381] Inventory lost in FBA warehouse — response received", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19822888381] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19824203951] Inventory lost in FBA warehouse — To contact us again", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19823932021] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19823788511] Inventory lost in FBA warehouse — evidence received", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19824203951] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19822888381] Inventory lost in FBA warehouse — case update", bold: true },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19823788511] *Your Help Needed* Inventory lost in FBA warehouse", bold: true },
  { sender: "Amazon Seller Support", subject: "RE:[CASE 19823932021] Inventory lost in FBA warehouse — case update", bold: false },
  { sender: "seller.service05@amazon.com", subject: "[Case ID:19822888381] *Your Help Needed* Inventory lost in FBA warehouse", bold: false },
  { sender: "Alderwick Partners Reporting", subject: "Q1 2026 FBA Recovery Summary — Example Holdings Inc.", bold: true },
  { sender: "Alderwick Partners Reporting", subject: "RE: Q1 recovery claim — payout detail remains outstanding", bold: true },
  { sender: "Alderwick Partners Reporting", subject: "Case 1842 · Provider recovery report attachments", bold: false },
];

function GmailAppRail() {
  return (
    <aside className="flex h-full w-[66px] shrink-0 flex-col items-center border-r border-[#E0E3E7] bg-[#F7F8FC] pt-4 text-[#4B5358]">
      <Menu className="mb-5 h-5 w-5" strokeWidth={1.8} />
      <div className="relative mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#D6E8FF] text-[#1A73E8]">
        <Mail className="h-[19px] w-[19px]" strokeWidth={1.8} />
        <span className="absolute -right-1 -top-1 rounded-full bg-[#B3261E] px-1 text-[9px] font-bold leading-4 text-white">99+</span>
      </div>
      <div className="flex flex-col items-center gap-7 text-[10px]">
        <div className="flex flex-col items-center gap-1"><span className="text-[18px] leading-none">▣</span><span>Chat</span></div>
        <div className="flex flex-col items-center gap-1"><Video className="h-[18px] w-[18px]" strokeWidth={1.6} /><span>Meet</span></div>
      </div>
    </aside>
  );
}

function GmailNavigation() {
  const items = [{ icon: Inbox, label: "Inbox", count: "4,466", active: true }, { icon: Star, label: "Starred" }, { icon: Clock3, label: "Snoozed" }, { icon: Flag, label: "Sent" }, { icon: FileText, label: "Drafts", count: "5" }, { icon: Folder, label: "Purchases", count: "34" }, { icon: ChevronDown, label: "More" }];
  return (
    <aside className="h-full w-[256px] shrink-0 border-r border-[#E0E3E7] bg-[#F8F9FC] pt-0">
      <div className="flex h-[62px] items-center gap-2 px-5 text-[23px] font-normal tracking-[-0.04em] text-[#202124]"><img src="/gmailicon.png" alt="" className="h-7 w-7 object-contain" />Gmail</div>
      <button type="button" className="ml-3 mt-1 flex h-[56px] w-[138px] items-center gap-3 rounded-[18px] bg-[#BFE5FF] px-5 text-[14px] font-medium text-[#202124] shadow-[0_1px_2px_rgba(60,64,67,0.08)]"><PenLine className="h-5 w-5" strokeWidth={2} />Compose</button>
      <div className="mt-5 pr-3">
        {items.map(({ icon: Icon, label, count, active }) => <div key={label} className={`flex h-[34px] items-center gap-3 rounded-r-full px-3 text-[14px] tracking-tight ${active ? "bg-[#DCEBFF] font-bold text-[#202124]" : "text-[#3C4043]"}`}><Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} /><span className="min-w-0 flex-1 truncate">{label}</span>{count ? <span className="pr-2 text-[12px] text-[#5F6368]">{count}</span> : null}</div>)}
      </div>
      <div className="mt-7 border-t border-[#E3E6E9] px-5 pt-5"><div className="flex items-center justify-between text-[14px] font-medium text-[#3C4043]"><span>Labels</span><span className="text-[22px] font-light leading-none">+</span></div><div className="mt-5 flex items-center gap-3 text-[14px] text-[#3C4043]"><ChevronDown className="h-4 w-4" />More</div></div>
    </aside>
  );
}

function GmailTopBar() {
  return (
    <header className="flex h-[62px] items-center gap-6 border-b border-[#E5E7EA] px-5">
      <div className="flex h-[44px] w-[520px] items-center gap-4 rounded-full bg-[#E9EEF6] px-5 text-[#3C4043] shadow-[inset_0_1px_1px_rgba(60,64,67,0.05)]"><Search className="h-5 w-5 shrink-0" strokeWidth={2} /><span className="flex-1 text-[14px] tracking-tight">seller central</span><X className="h-5 w-5" strokeWidth={2} /><span className="rounded-full bg-[#DCE9FF] px-2 py-1 text-[10px] text-[#45617C]">Search</span></div>
      <div className="flex h-11 items-center gap-2 rounded-full bg-[#EEF2F8] px-4 text-[13px] text-[#3C4043]"><span className="h-3 w-3 rounded-full bg-[#1E8E3E]" />Active<ChevronDown className="h-4 w-4" strokeWidth={2} /></div>
      <CircleHelp className="h-5 w-5 shrink-0 text-[#4B5358]" strokeWidth={1.8} /><Settings className="h-5 w-5 shrink-0 text-[#4B5358]" strokeWidth={1.8} />
    </header>
  );
}

function GmailMessageToolbar({ opened }: { opened: boolean }) {
  return <div className="flex h-[50px] items-center gap-6 border-b border-[#E5E7EA] px-5 text-[#4B5358]">{opened ? <><button type="button" aria-label="Back to inbox" className="rounded-full p-1 hover:bg-[#F1F3F4]"><ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.8} /></button><Archive className="h-[17px] w-[17px]" strokeWidth={1.8} /><CircleHelp className="h-[17px] w-[17px]" strokeWidth={1.8} /><Trash2 className="h-[17px] w-[17px]" strokeWidth={1.8} /><Mail className="h-[17px] w-[17px]" strokeWidth={1.8} /><Folder className="h-[17px] w-[17px]" strokeWidth={1.8} /><MoreHorizontal className="h-[18px] w-[18px]" strokeWidth={1.8} /></> : <><span className="flex items-center gap-2"><span className="flex h-4 w-4 items-center justify-center rounded-[2px] border border-[#7C858A]"><span className="h-px w-2 bg-[#7C858A]" /></span><ChevronDown className="h-3 w-3" /></span><Archive className="h-[17px] w-[17px]" /><CircleHelp className="h-[17px] w-[17px]" /><Trash2 className="h-[17px] w-[17px]" /><Mail className="h-[17px] w-[17px]" /><Folder className="h-[17px] w-[17px]" /><MoreHorizontal className="h-[18px] w-[18px]" /></>}<span className="ml-auto text-[12px] text-[#7A8389]">{opened ? "1 of 4,466" : "1–20 of 4,466"}</span></div>;
}

function GmailList({ onOpen }: { onOpen: () => void }) {
  return <div className="flex min-h-0 flex-1 flex-col"><div className="flex h-[50px] shrink-0 items-center gap-5 border-b border-[#E5E7EA] px-5"><div className="flex h-[34px] items-center rounded-[6px] border border-[#9AA7B5] bg-white text-[13px]"><span className="bg-[#D8E7FF] px-4 py-2 font-medium">Mail</span><span className="border-l border-[#B8BEC5] px-4 py-2">Conversations</span><span className="hidden border-l border-[#B8BEC5] px-4 py-2 lg:block">Spaces</span></div>{["From", "Any time", "Has attachment", "To", "Is unread"].map((filter) => <div key={filter} className="hidden h-[34px] shrink-0 items-center gap-2 rounded-[7px] border border-[#AAB2BA] bg-white px-3 text-[13px] text-[#3C4043] xl:flex">{filter}<ChevronDown className="h-3.5 w-3.5" /></div>)}</div><div className="min-h-0 flex-1 divide-y divide-[#E4E7EA] overflow-y-auto">{originalInboxMessages.map((row, index) => <button type="button" key={`${index}-${row.sender}-${row.subject}`} onClick={onOpen} data-demo-target={index === 0 ? "gmail-open-amazon-case" : undefined} className={`flex h-[40px] w-full items-center gap-4 border-b border-[#E4E7EA] px-5 text-left text-[13px] tracking-tight ${row.bold ? "font-semibold text-[#202124]" : "text-[#4A5359]"}`}><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-[#A7AFB5]" /><Star className="h-[17px] w-[17px] shrink-0 text-[#9AA2A7]" strokeWidth={1.6} /><span className="w-[190px] shrink-0 truncate">{row.sender}</span><span className="shrink-0 rounded-[4px] bg-[#E8EAED] px-2 py-0.5 text-[11px] font-normal text-[#59636A]">Inbox</span><span className="min-w-0 truncate">{row.subject}</span></button>)}</div></div>;
}

function EvidenceCard() {
  const facts = [["Provider case", "1842"], ["Review period", "January 1–March 31, 2026"], ["Evidence boundary", "Amazon US"], ["Claimed recovery", "$42,800"], ["Payout detail", "Outstanding"], ["Current state", "Unverified"]];
  return <div className="mt-7 rounded-[6px] border border-[#DDE6F0] bg-[#F7FAFE] p-4"><div className="flex items-center justify-between gap-4"><p className="text-[10px] font-semibold text-[#6A7782]">Margin-linked Q1 case context · separate from Amazon’s email</p><span className="rounded-full bg-[#FFF1C7] px-2.5 py-1 text-[10px] font-semibold text-[#8A5A00]">Unverified</span></div><div className="mt-3 grid grid-cols-3 gap-x-6 gap-y-3">{facts.map(([label, value]) => <div key={label}><p className="text-[10px] text-[#7A858C]">{label}</p><p className="mt-0.5 text-[12px] font-semibold tracking-tight text-[#26333A]">{value}</p></div>)}</div><p className="mt-3 text-[11px] leading-5 text-[#59636B]">The provider-reported $42,800 is not proof of payment, reconciliation, or closure; payout and settlement evidence remain to be checked.</p></div>;
}

function AttachmentCard({ name, detail, tone }: { name: string; detail: string; tone: "red" | "green" }) {
  const Icon = tone === "green" ? Folder : FileText;
  const toneClass = tone === "green" ? "bg-[#E7F4EA] text-[#25803C]" : "bg-[#FCE8E6] text-[#B3261E]";
  return <div className="flex w-[218px] items-center gap-2.5 rounded-[6px] border border-[#DDE2E7] bg-white p-2.5"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] ${toneClass}`}><Icon className="h-4 w-4" /></span><span className="min-w-0"><span className="block truncate text-[11px] font-medium text-[#3C4043]">{name}</span><span className="mt-0.5 block truncate text-[10px] text-[#7A8389]">{detail}</span></span></div>;
}

function GmailOpenedMessage({ phase }: { phase: "heading" | "scroll" | "return" }) {
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    if (phase === "heading") {
      article.scrollTop = 0;
      return;
    }
    if (phase !== "scroll") return;
    const start = article.scrollTop;
    const target = article.scrollHeight - article.clientHeight;
    const startedAt = performance.now();
    const duration = 1150;
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      article.scrollTop = start + (target - start) * eased;
      if (progress < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  return <article ref={articleRef} aria-label="Open Alderwick Partners provider recovery email" className="h-[608px] overflow-y-auto px-8 py-7"><div className="flex items-start justify-between gap-5"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h1 className="text-[24px] font-normal leading-tight tracking-[-0.025em] text-[#202124]">Q1 2026 FBA Recovery Summary — Case 1842</h1><span className="rounded-[3px] bg-[#E8F0FE] px-2 py-1 text-[10px] font-medium text-[#1967D2]">Inbox</span></div><div className="mt-5 flex items-start gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#232F3E] text-[12px] font-semibold text-white">a</div><div className="min-w-0 text-[13px] leading-5 text-[#5F6368]"><p><strong className="font-semibold text-[#202124]">Alderwick Partners Reporting</strong> <span className="text-[#7A8389]">&lt;claims@alderwickpartners.example&gt;</span></p><p>to Example Holdings Inc. · <button type="button" className="text-[#5F6368] underline decoration-dotted underline-offset-2">details</button></p></div></div></div><div className="flex shrink-0 items-center gap-4 text-[#6B7378]"><span className="text-[12px]">Q1 2026</span><Star className="h-5 w-5" strokeWidth={1.6} /><Reply className="h-5 w-5" strokeWidth={1.7} /></div></div><EvidenceCard /><div className="mt-7 max-w-[790px] text-[13px] leading-6 text-[#3C4043]"><p>Hello Example Holdings Inc.,</p><p className="mt-4">Our Q1 recovery report records a provider-reported baseline of <strong>$42,800</strong> for January 1–March 31, 2026 under case <strong>1842</strong>.</p><p className="mt-4">The report references the attached schedule and case history. It is an operational claim only: the reported amount is not yet established as reconciled cash, and no commission basis should be treated as approved until Amazon settlement and ledger records are checked.</p><p className="mt-4">The source-record review still requires:</p><ul className="mt-2 list-disc space-y-1 pl-5"><li>Case and SKU references connected to the underlying shipment.</li><li>Settlement period and payout detail, including the missing $2,100 schedule.</li><li>Cash clearing and any later reversal or offset, including the $3,600 position.</li></ul><p className="mt-4">The provider report is captured as an unverified baseline. Please do not treat this email as proof of payment, reconciliation, or closure.</p><p className="mt-4">Thank you,<br /><strong>Alderwick Partners Reporting</strong><br />Provider recovery reporting</p></div><div className="mt-8 border-t border-[#E5E7EA] pt-5"><div className="flex items-center justify-between"><p className="text-[11px] font-medium text-[#6B7378]">Attachments · 3</p><button type="button" className="flex items-center gap-1.5 text-[11px] font-medium text-[#1967D2]"><Paperclip className="h-3.5 w-3.5" />Download all</button></div><div className="mt-3 flex flex-wrap gap-3"><AttachmentCard name="AlderwickPartners-Q1-2026-Recovery-Summary.csv" detail="Case 1842 · Provider report" tone="red" /><AttachmentCard name="Case-19822888381-notes.pdf" detail="Provider response · Context only" tone="green" /><AttachmentCard name="Payout-detail-request.txt" detail="Settlement gap · Not attached" tone="red" /></div></div><div className="mt-7 flex gap-3 pb-4"><button type="button" className="flex h-10 items-center gap-2 rounded-[5px] border border-[#C7CED5] bg-white px-5 text-[12px] font-medium text-[#3C4043]"><Reply className="h-4 w-4" />Reply</button><button type="button" className="flex h-10 items-center gap-2 rounded-[5px] border border-[#C7CED5] bg-white px-5 text-[12px] font-medium text-[#3C4043]"><MoreHorizontal className="h-4 w-4" />Forward</button></div></article>;
}

export function GmailInterface({ opened, onOpen, openedPhase = "heading" }: { opened: boolean; onOpen: () => void; openedPhase?: "heading" | "scroll" | "return" }) {
  return <div className="relative flex h-[720px] w-[1136px] shrink-0 overflow-hidden bg-white text-[#202124]"><GmailAppRail /><GmailNavigation /><section className="min-w-0 flex-1 bg-white"><GmailTopBar />{opened ? <><GmailMessageToolbar opened /><GmailOpenedMessage phase={openedPhase} /></> : <><GmailMessageToolbar opened={false} /><GmailList onOpen={onOpen} /></>}</section></div>;
}

export function GmailHandoffInterlude({ onComplete, playing, duration = 9000 }: { onComplete: () => void; playing: boolean; duration?: number }) {
  const reduceMotion = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const openedAt = 2300;
  const openedElapsed = Math.max(0, elapsed - openedAt);
  const listIsFocused = !opened && elapsed >= 650;
  const listIsPressed = !opened && elapsed >= 1850;
  const openedPhase: "heading" | "scroll" | "return" = openedElapsed < 1800 ? "heading" : openedElapsed < 3100 ? "scroll" : "return";

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (playing || !DEMO_AUTO_PLAYBACK_ENABLED) setElapsed((value) => value + 100);
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!opened && elapsed >= openedAt) setOpened(true);
  }, [elapsed, opened]);

  useEffect(() => {
    if (opened && elapsed >= duration + openedAt) onComplete();
  }, [duration, elapsed, onComplete, opened]);

  const cursorPhase = reduceMotion || listIsPressed ? "pressed" : listIsFocused ? "moving" : "idle";
  const listScale = listIsFocused ? 2.35 : 1;
  const openScale = openedPhase === "return" ? 1 : 2.25;

  return <div className="flex min-h-[720px] w-full items-center justify-center overflow-x-auto bg-white" aria-label="Gmail evidence source handoff">
    <AnimatePresence mode="wait" initial={false}>
      {!opened ? <motion.div key="gmail-list" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0, scale: listScale }} exit={{ opacity: 0, scale: 1 }} transition={{ opacity: { duration: 0.35 }, x: { duration: 0.35 }, scale: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }} style={{ transformOrigin: "57% 22%" }} className="relative h-[720px] w-[1136px] shrink-0">
        <GmailInterface opened={false} onOpen={() => setOpened(true)} />
        <motion.span aria-hidden="true" animate={cursorPhase === "idle" ? { left: "17%", top: "104%" } : { left: "57%", top: "23%" }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }} className={`pointer-events-none absolute z-20 text-[#182026] drop-shadow-[0_5px_6px_rgba(24,32,38,0.2)] ${cursorPhase === "pressed" ? "scale-95" : ""}`}>
          <MousePointer2 className="h-8 w-8 fill-white stroke-[1.8] sm:h-10 sm:w-10" />
          {cursorPhase === "pressed" && <motion.span initial={{ opacity: 0, scale: 0.45 }} animate={{ opacity: [0, 0.9, 0], scale: [0.45, 1.2, 1.65] }} transition={{ duration: 0.55 }} className="absolute -left-2 -top-2 h-10 w-10 rounded-full border border-[#0B74DE]/65" />}
        </motion.span>
      </motion.div> : <motion.div key="gmail-opened" initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: openScale }} exit={{ opacity: 0, scale: 1 }} transition={{ opacity: { duration: 0.38 }, scale: { duration: openedPhase === "return" ? 0.9 : 1.05, ease: [0.22, 1, 0.36, 1] } }} style={{ transformOrigin: "57% 13%" }} className="h-[720px] w-[1136px] shrink-0">
        <GmailInterface opened onOpen={() => undefined} openedPhase={openedPhase} />
      </motion.div>}
    </AnimatePresence>
  </div>;
}
