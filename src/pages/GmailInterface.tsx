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
    <main className="min-h-screen overflow-x-hidden bg-white text-[#202124]">
      <div className="mx-auto max-w-[1240px]">
        <section
          aria-label="Gmail interface visual"
          className="overflow-x-auto bg-transparent"
        >
          <HeroInboxVisual standalone />
        </section>
      </div>
    </main>
  );
}
