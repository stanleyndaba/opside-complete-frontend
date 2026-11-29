import { useState, type ReactNode } from "react";
import {
  Activity,
  Bell,
  CheckSquare,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FileOutput,
  FolderSearch,
  LayoutDashboard,
  ListChecks,
  Search,
  Settings2,
  ShieldCheck,
  Store,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

type NavItem = {
  label: string;
  icon: LucideIcon;
  count?: number;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const navigationGroups: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Financial questions", icon: ClipboardList },
    ],
  },
  {
    label: "Investigation",
    items: [
      { label: "Reviews", icon: FolderSearch },
      { label: "Evidence", icon: FileCheck2 },
      { label: "Financial positions", icon: CheckSquare },
      { label: "Actions", icon: ListChecks },
      { label: "Approvals", icon: ShieldCheck, count: 3 },
    ],
  },
  {
    label: "Handoffs",
    items: [
      { label: "Reports", icon: FileOutput },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "People and permissions", icon: UsersRound },
      { label: "Accounts and marketplaces", icon: Store },
      { label: "Workspace settings", icon: Settings2 },
    ],
  },
];

const questionFilters = ["All questions", "My questions", "Needs attention", "Awaiting approval", "Unresolved", "Closed"];
const reviewFilters = ["Active reviews", "Review boundaries", "Read-only examinations", "Completed reviews"];
const evidenceFilters = ["Evidence inbox", "Source register", "Evidence gaps", "Evidence lineage"];
const positionFilters = ["Position register", "Draft positions", "Unresolved positions", "Verified positions", "Closed positions"];
const actionFilters = ["Action register", "Assigned to me", "Blocked by evidence", "Follow-ups", "Escalations", "Completed actions"];
const approvalFilters = ["Awaiting my approval", "Approved", "Declined", "Approval history"];
const reportFilters = ["Position reports", "Executive summaries", "Finance handoff", "Operations action list", "Provider verification record", "Evidence ledger", "Export history"];

const filterMap: Record<string, string[]> = {
  "Financial questions": questionFilters,
  Reviews: reviewFilters,
  Evidence: evidenceFilters,
  "Financial positions": positionFilters,
  Actions: actionFilters,
  Approvals: approvalFilters,
  Reports: reportFilters,
};

type DemoTestsWorkspaceItem = { label: string; icon: LucideIcon };

function SidebarItem({ item, active, onClick, nested = false }: { item: NavItem; active?: boolean; onClick: () => void; nested?: boolean }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-2.5 rounded-[9px] px-3 py-2 text-left transition-colors sm:py-2.5 ${
        nested ? "pl-9" : ""
      } ${active ? "bg-[#efefef] text-[#25292a]" : "text-[#525455] hover:bg-[#f5f5f5]"}`}
    >
      <Icon className={`h-[17px] w-[17px] shrink-0 stroke-[1.8] ${active ? "text-[#25292a]" : "text-[#1c1d1e]"}`} />
      <span className="min-w-0 flex-1 truncate text-[12px] font-medium tracking-[-0.02em] sm:text-[14px]">{item.label}</span>
      {item.count !== undefined && <span className="text-[11px] font-normal text-[#969797] sm:text-[13px]">{item.count}</span>}
    </button>
  );
}

function SidebarGroup({ group, currentActive, onSelect }: { group: NavGroup; currentActive: string; onSelect: (label: string) => void }) {
  return (
    <nav aria-label={`${group.label} navigation`} className="space-y-1">
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1]">{group.label}</p>
      {group.items.map((item) => (
        <SidebarItem key={item.label} item={item} active={currentActive === item.label} onClick={() => onSelect(item.label)} />
      ))}
    </nav>
  );
}

export function DemoTestsShell({ children, embedded = false, workspaceItems = [], activeWorkspace, onWorkspaceChange }: { children?: ReactNode; embedded?: boolean; workspaceItems?: DemoTestsWorkspaceItem[]; activeWorkspace?: string; onWorkspaceChange?: (label: string) => void }) {
  const [active, setActive] = useState("Overview");
  const currentActive = activeWorkspace ?? active;
  const selectItem = (label: string) => {
    setActive(label);
    onWorkspaceChange?.(label);
  };
  const activeFilters = filterMap[currentActive];

  return (
    <main className={`${embedded ? "h-full min-h-0 w-full p-0" : "min-h-screen px-3 py-3 sm:px-6 sm:py-6 lg:px-10 lg:py-10"} overflow-x-hidden bg-white text-[#18191a]`}>
      <section className={`${embedded ? "h-full min-h-0 max-w-none rounded-[14px] border border-[#e1e1e1] shadow-[0_12px_36px_rgba(15,34,39,0.08)]" : "min-h-[calc(100vh-0.75rem)] max-w-[1420px] rounded-[16px] shadow-[0_30px_80px_rgba(15,34,39,0.22)] sm:min-h-[calc(100vh-1.5rem)] lg:min-h-[calc(100vh-2.5rem)]"} mx-auto flex w-full overflow-hidden bg-[#fafafa]`}>
        <aside className={`${embedded ? "flex w-[136px] min-w-[136px] px-2 py-3 sm:w-[184px] sm:min-w-[184px] sm:px-3 sm:py-4" : "flex w-[210px] min-w-[210px] px-3 py-5 sm:w-[240px] sm:min-w-[240px] sm:px-4 sm:py-6"} max-h-full shrink-0 flex-col overflow-y-auto border-r border-[#e1e1e1] bg-white`}>
          <div className="mb-7 flex items-center justify-between gap-2 px-2">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold tracking-[-0.03em] text-[#18191a]">Margin</p>
              <p className="mt-1 truncate text-[10px] text-[#969797]">Financial position workspace</p>
            </div>
            <button type="button" onClick={() => selectItem("Start financial review")} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#25292a] text-white transition hover:bg-[#3b4142]" aria-label="Start financial review">
              <ClipboardCheck className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6">
            {navigationGroups.map((group) => <SidebarGroup key={group.label} group={group} currentActive={currentActive} onSelect={selectItem} />)}

            {workspaceItems.length > 0 && (
              <nav aria-label="Additional workspace navigation" className="space-y-1 border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1]">Workspace views</p>
                {workspaceItems.map(({ label, icon: Icon }) => (
                  <SidebarItem key={label} item={{ label, icon: Icon }} active={currentActive === label} onClick={() => selectItem(label)} />
                ))}
              </nav>
            )}

            {activeFilters && (
              <nav aria-label={`${currentActive} filters`} className="border-t border-[#ececec] pt-5">
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a0a1a1]">Views</p>
                <div className="space-y-1">
                  {activeFilters.map((label) => <SidebarItem key={label} item={{ label, icon: Activity }} nested active={currentActive === label} onClick={() => selectItem(label)} />)}
                </div>
              </nav>
            )}
          </div>

          <div className="mt-auto border-t border-[#ececec] px-3 pt-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25292a] text-[10px] font-semibold text-white">M</span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[#25292a]">Margin team</p>
                <p className="truncate text-[10px] text-[#969797]">Example Holdings Inc.</p>
              </div>
            </div>
          </div>
        </aside>

        <section className={`${embedded ? "h-full px-3 py-3 md:px-5 md:py-4" : "px-3 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10"} min-w-0 flex-1 overflow-y-auto bg-[#fbfbfb]`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button type="button" className="hidden min-w-0 shrink-0 items-center gap-1 rounded-[8px] border border-[#dedede] bg-white px-2.5 py-2 text-left text-[11px] font-medium text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4] md:flex" aria-label="Switch workspace">
                <span className="max-w-[150px] truncate">Example Holdings Inc. / Amazon US</span>
                <ChevronDown className="h-3 w-3 shrink-0 text-[#77797a]" />
              </button>
              <div className="relative min-w-0 max-w-[610px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.7] text-[#656767]" />
              <input placeholder="Search financial questions, records, positions, actions…" aria-label="Search Margin" className="h-[42px] w-full rounded-[20px] border-0 bg-[#f0f0f0] pl-10 pr-3 text-[12px] text-[#1e2021] outline-none placeholder:text-[#7d7e7f] focus:ring-2 focus:ring-[#ccd0d0] sm:text-[15px]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => selectItem("Start financial review")} className="hidden h-8 items-center gap-1.5 rounded-[8px] bg-[#25292a] px-3 text-[11px] font-semibold text-white transition hover:bg-[#3b4142] sm:flex" aria-label="Start financial review">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Start review
              </button>
              <button type="button" onClick={() => selectItem("Approvals")} className="relative flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4]" aria-label="Approvals">
                <Bell className="h-4 w-4" strokeWidth={1.9} />
                <span className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#245BFF] px-1 text-[8px] font-semibold text-white">3</span>
              </button>
              <button type="button" aria-label="Evidence standard" className="hidden h-8 w-8 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-[#25292a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f4f4f4] sm:flex"><CircleHelp className="h-4 w-4" strokeWidth={1.9} /></button>
              <button type="button" aria-label="Workspace menu" className="hidden h-8 items-center gap-1.5 rounded-full bg-[#25292a] px-2 text-white sm:flex"><UserRound className="h-4 w-4" /><ChevronDown className="h-3 w-3" /></button>
            </div>
          </div>

          <div className={`${embedded ? "mt-3 min-h-0" : "mt-7 min-h-[calc(100vh-150px)] sm:mt-9"} overflow-hidden`}>
            {children}
          </div>
        </section>
      </section>
    </main>
  );
}

export default function DemoTests() {
  return <DemoTestsShell />;
}
