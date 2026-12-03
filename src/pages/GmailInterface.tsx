import { usePageMeta } from '@/hooks/usePageMeta';
import { HeroInboxVisual } from '@/components/landing/HeroInboxVisual';

export default function GmailInterface() {
  usePageMeta({
    title: 'Gmail Interface | Margin',
    description: 'A standalone Gmail-style financial operations interface from Margin.',
    url: '/gmail-interface',
    robots: 'noindex, nofollow',
  });

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F3F6F8] p-3 text-[#202124] sm:p-6 lg:p-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-4 flex items-center justify-between gap-4 px-1 text-[11px] tracking-tight text-[#68747C] sm:mb-5 sm:px-2">
          <span className="font-medium">Margin · Gmail interface</span>
          <span className="hidden sm:inline">Amazon financial operations</span>
        </div>
        <section
          aria-label="Gmail interface visual"
          className="overflow-x-auto rounded-[6px] border border-[#DCE3E8] bg-[#E8EDF1] p-2 shadow-[0_25px_70px_rgba(24,32,38,0.16)] sm:p-4"
        >
          <HeroInboxVisual standalone />
        </section>
      </div>
    </main>
  );
}
