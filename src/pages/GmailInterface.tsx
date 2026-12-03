import { usePageMeta } from '@/hooks/usePageMeta';
import { HeroInboxVisual } from '@/components/landing/HeroInboxVisual';
import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

export default function GmailInterface() {
  const navigate = useNavigate();
  const hasOpened = useRef(false);

  usePageMeta({
    title: 'Gmail Interface | Margin',
    description: 'A standalone Gmail-style financial operations interface from Margin.',
    url: '/gmail-interface',
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!hasOpened.current) navigate('/open-gmail-interface');
    }, 2900);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="flex min-h-screen items-center overflow-x-hidden bg-white text-[#202124]">
      <div className="mx-auto w-full max-w-[1240px]">
        <section
          aria-label="Gmail interface visual"
          className="overflow-x-auto bg-transparent"
        >
          <div className="relative h-[629px] w-[1136px]">
            <HeroInboxVisual standalone onCaseOpen={() => { hasOpened.current = true; navigate('/open-gmail-interface'); }} />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 text-[#202124] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
              initial={{ left: 986, top: 560, opacity: 0 }}
              animate={{ left: [986, 986, 674], top: [560, 560, 190], opacity: [0, 1, 1] }}
              transition={{ duration: 2.25, times: [0, 0.2, 1], ease: 'easeInOut' }}
            >
              <MousePointer2 className="h-7 w-7 fill-white" strokeWidth={1.8} />
              <motion.span
                className="absolute -left-1.5 -top-1.5 h-9 w-9 rounded-full border border-[#1A73E8]"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0, 0.7, 0], scale: [0.5, 0.5, 1, 1.25] }}
                transition={{ delay: 2.15, duration: 0.65, times: [0, 0.35, 0.65, 1] }}
              />
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
