import { usePageMeta } from '@/hooks/usePageMeta';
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
  Package,
  Paperclip,
  PenLine,
  Reply,
  Search,
  Settings,
  Star,
  Trash2,
  Video,
  X,
} from 'lucide-react';

const messageRows = [
  { label: 'Inbox', count: '4,466', active: true, icon: Inbox },
  { label: 'Starred', icon: Star },
  { label: 'Snoozed', icon: Clock3 },
  { label: 'Sent', icon: Flag },
  { label: 'Drafts', count: '5', icon: FileText },
  { label: 'Purchases', count: '34', icon: Package },
  { label: 'More', icon: ChevronDown },
];

const caseFacts = [
  ['Case ID', '19823932021'],
  ['Shipment ID', 'FBA17-ONT8-260114'],
  ['FNSKU', 'NCS-48OZ-BLK'],
  ['ASIN', 'B0NSTAR48OZ'],
  ['Expected / received', '60 units / 46 units'],
  ['Fulfillment center', 'ONT8 · Moreno Valley, CA'],
];

const attachments = [
  { name: 'Shipment Receiving Register.pdf', detail: '428 KB · Seller evidence', icon: FileText, tone: 'text-[#D93025] bg-[#FCE8E6]' },
  { name: 'Receiving Variance Schedule.xlsx', detail: '86 KB · Reconciliation schedule', icon: FileText, tone: 'text-[#188038] bg-[#E6F4EA]' },
  { name: 'Carrier Custody Record.pdf', detail: '1.2 MB · Proof of delivery', icon: FileText, tone: 'text-[#D93025] bg-[#FCE8E6]' },
];

function MailNav() {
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

function FolderNav() {
  return (
    <aside className="h-full w-[256px] shrink-0 border-r border-[#E0E3E7] bg-[#F8F9FC] pt-0">
      <div className="flex h-[62px] items-center gap-2 px-5 text-[23px] font-normal tracking-[-0.04em] text-[#202124]"><img src="/gmailicon.png" alt="" className="h-7 w-7 object-contain" /><span>Gmail</span></div>
      <button type="button" className="ml-3 mt-1 flex h-[56px] w-[138px] items-center gap-3 rounded-[18px] bg-[#BFE5FF] px-5 text-[14px] font-medium text-[#202124] shadow-[0_1px_2px_rgba(60,64,67,0.08)]"><PenLine className="h-5 w-5" strokeWidth={2} />Compose</button>
      <div className="mt-5 pr-3">
        {messageRows.map(({ label, count, active, icon: Icon }) => <div key={label} className={`flex h-[34px] items-center gap-3 rounded-r-full px-3 text-[14px] tracking-tight ${active ? 'bg-[#DCEBFF] font-bold text-[#202124]' : 'text-[#3C4043]'}`}><Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} /><span className="min-w-0 flex-1 truncate">{label}</span>{count ? <span className="pr-2 text-[12px] text-[#5F6368]">{count}</span> : null}</div>)}
      </div>
      <div className="mt-7 border-t border-[#E3E6E9] px-5 pt-5"><div className="flex items-center justify-between text-[14px] font-medium text-[#3C4043]"><span>Labels</span><span className="text-[22px] font-light leading-none">+</span></div><div className="mt-5 flex items-center gap-3 text-[14px] text-[#3C4043]"><ChevronDown className="h-4 w-4" /><span>More</span></div></div>
    </aside>
  );
}

function GmailToolbar() {
  return <div className="flex h-[50px] items-center gap-6 border-b border-[#E5E7EA] px-5 text-[#4B5358]"><button type="button" className="rounded-full p-1 hover:bg-[#F1F3F4]" aria-label="Back to inbox"><ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.8} /></button><Archive className="h-[17px] w-[17px]" strokeWidth={1.8} /><CircleHelp className="h-[17px] w-[17px]" strokeWidth={1.8} /><Trash2 className="h-[17px] w-[17px]" strokeWidth={1.8} /><Mail className="h-[17px] w-[17px]" strokeWidth={1.8} /><Folder className="h-[17px] w-[17px]" strokeWidth={1.8} /><MoreHorizontal className="h-[18px] w-[18px]" strokeWidth={1.8} /><span className="ml-auto text-[12px] text-[#7A8389]">1 of 4,466</span></div>;
}

export default function OpenGmailInterface() {
  usePageMeta({ title: 'Open Gmail Interface | Margin', description: 'A simulated open Gmail message showing an Amazon Seller Support inventory case.', url: '/open-gmail-interface', robots: 'noindex, nofollow' });

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F3F6F8] p-3 text-[#202124] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-4 flex items-center justify-between gap-4 px-1 text-[11px] tracking-tight text-[#68747C] sm:mb-5 sm:px-2"><span className="font-medium">Margin · Open Gmail interface</span><span className="hidden sm:inline">Simulated Amazon Seller Support correspondence</span></div>
        <section aria-label="Open Gmail message interface" className="overflow-x-auto rounded-[6px] border border-[#DCE3E8] bg-[#E8EDF1] p-2 shadow-[0_25px_70px_rgba(24,32,38,0.16)] sm:p-4">
          <div className="relative flex h-[720px] w-[1136px] shrink-0 overflow-hidden rounded-[3px] bg-white text-[#202124]">
            <MailNav />
            <FolderNav />
            <section className="min-w-0 flex-1 bg-white">
              <header className="flex h-[62px] items-center gap-6 border-b border-[#E5E7EA] px-5"><div className="flex h-[44px] w-[520px] items-center gap-4 rounded-full bg-[#E9EEF6] px-5 text-[#3C4043] shadow-[inset_0_1px_1px_rgba(60,64,67,0.05)]"><Search className="h-5 w-5 shrink-0" strokeWidth={2} /><span className="flex-1 text-[14px] tracking-tight">seller central</span><X className="h-5 w-5" strokeWidth={2} /><span className="rounded-full bg-[#DCE9FF] px-2 py-1 text-[10px] text-[#45617C]">Search</span></div><div className="flex h-11 items-center gap-2 rounded-full bg-[#EEF2F8] px-4 text-[13px] text-[#3C4043]"><span className="h-3 w-3 rounded-full bg-[#1E8E3E]" />Active<ChevronDown className="h-4 w-4" /></div><CircleHelp className="h-5 w-5 shrink-0 text-[#4B5358]" strokeWidth={1.8} /><Settings className="h-5 w-5 shrink-0 text-[#4B5358]" strokeWidth={1.8} /></header>
              <GmailToolbar />
              <article className="h-[608px] overflow-y-auto px-8 py-7" aria-label="Open Amazon Seller Support email">
                <div className="flex items-start justify-between gap-5"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h1 className="text-[24px] font-normal leading-tight tracking-[-0.025em] text-[#202124]">[Case ID:19823932021] *Your Help Needed* Inventory lost in FBA warehouse -</h1><span className="rounded-[3px] bg-[#E8F0FE] px-2 py-1 text-[10px] font-medium text-[#1967D2]">Inbox</span></div><div className="mt-5 flex items-start gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#232F3E] text-[12px] font-semibold text-white">a</div><div className="min-w-0 text-[13px] leading-5 text-[#5F6368]"><p><strong className="font-semibold text-[#202124]">Amazon Seller Support</strong> <span className="text-[#7A8389]">&lt;seller-support@amazon.com&gt;</span></p><p>to Northstar Commerce LLC · <button type="button" className="text-[#5F6368] underline decoration-dotted underline-offset-2">details</button></p></div></div></div><div className="flex shrink-0 items-center gap-4 text-[#6B7378]"><span className="text-[12px]">May 09, 2026, 11:16 AM</span><Star className="h-5 w-5" strokeWidth={1.6} /><Reply className="h-5 w-5" strokeWidth={1.7} /></div></div>
                <div className="mt-7 rounded-[6px] border border-[#DDE6F0] bg-[#F7FAFE] p-4"><div className="flex items-center justify-between gap-4"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6A7782]">FBA inventory case · simulated record</p><span className="rounded-full bg-[#FFF1C7] px-2.5 py-1 text-[10px] font-semibold text-[#8A5A00]">Action required</span></div><div className="mt-3 grid grid-cols-3 gap-x-6 gap-y-3">{caseFacts.map(([label, value]) => <div key={label}><p className="text-[10px] text-[#7A858C]">{label}</p><p className="mt-0.5 text-[12px] font-semibold tracking-tight text-[#26333A]">{value}</p></div>)}</div></div>
                <div className="mt-7 max-w-[790px] text-[13px] leading-6 text-[#3C4043]"><p>Hello Northstar Commerce LLC,</p><p className="mt-4">We understand that you are contacting us regarding inventory that was not fully received for shipment <strong>FBA17-ONT8-260114</strong>.</p><p className="mt-4">Our review shows that the shipment was closed with <strong>46 units received against 60 units expected</strong>. We have opened an inventory investigation under case <strong>19823932021</strong> and are reviewing the receiving event, fulfillment-center adjustment history, and the supporting shipment information.</p><p className="mt-4">To continue the investigation, please reply with the following information if it is not already attached:</p><ul className="mt-2 list-disc space-y-1 pl-5"><li>Proof of delivery or carrier handoff record.</li><li>Itemized invoice or sourcing-cost documentation for the affected units.</li><li>The shipment receiving or reconciliation report showing the 14-unit variance.</li></ul><p className="mt-4">Please do not open a duplicate case for the same shipment while this investigation is in progress. We will update this case when the receiving records and reimbursement eligibility review are complete.</p><p className="mt-4">Thank you,<br /><strong>Amazon Seller Support</strong><br />Fulfillment by Amazon · Inventory adjustments</p></div>
                <div className="mt-8 border-t border-[#E5E7EA] pt-5"><div className="flex items-center justify-between"><p className="text-[11px] font-medium text-[#6B7378]">Attachments · 3</p><button type="button" className="flex items-center gap-1.5 text-[11px] font-medium text-[#1967D2]"><Paperclip className="h-3.5 w-3.5" />Download all</button></div><div className="mt-3 flex flex-wrap gap-3">{attachments.map(({ name, detail, icon: Icon, tone }) => <div key={name} className="flex w-[218px] items-center gap-2.5 rounded-[6px] border border-[#DDE2E7] bg-white p-2.5"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] ${tone}`}><Icon className="h-4 w-4" /></span><span className="min-w-0"><span className="block truncate text-[11px] font-medium text-[#3C4043]">{name}</span><span className="mt-0.5 block truncate text-[10px] text-[#7A8389]">{detail}</span></span></div>)}</div></div>
                <div className="mt-7 flex gap-3 pb-4"><button type="button" className="flex h-10 items-center gap-2 rounded-[5px] border border-[#C7CED5] bg-white px-5 text-[12px] font-medium text-[#3C4043] hover:bg-[#F8FAFC]"><Reply className="h-4 w-4" />Reply</button><button type="button" className="flex h-10 items-center gap-2 rounded-[5px] border border-[#C7CED5] bg-white px-5 text-[12px] font-medium text-[#3C4043] hover:bg-[#F8FAFC]"><MoreHorizontal className="h-4 w-4" />Forward</button></div>
              </article>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
