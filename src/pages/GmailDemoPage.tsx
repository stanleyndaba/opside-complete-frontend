import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { HeroInboxVisual } from '@/components/landing/HeroInboxVisual';
import { YouCursor as MousePointer2 } from '@/components/demo/YouCursor';
import OpenGmailInterface from './OpenGmailInterface';

type GmailDemoMode = 'inbox' | 'message';

type GmailDemoPageProps = {
  initialMode?: GmailDemoMode;
};

export default function GmailDemoPage({ initialMode = 'inbox' }: GmailDemoPageProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState<GmailDemoMode>(initialMode);
  const hasOpened = useRef(initialMode === 'message');

  usePageMeta({
    title: mode === 'message' ? 'Open Gmail Interface | Margin' : 'Gmail Interface | Margin',
    description: 'A simulated Gmail workflow showing an Amazon Seller Support inventory case.',
    url: location.pathname,
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    const nextMode = location.pathname === '/open-gmail-interface' ? 'message' : 'inbox';
    setMode(nextMode);
    hasOpened.current = nextMode === 'message';
  }, [location.pathname]);

  const openMessage = useCallback(() => {
    if (hasOpened.current) return;
    hasOpened.current = true;
    setMode('message');
    navigate('/open-gmail-interface');
  }, [navigate]);

  useEffect(() => {
    if (mode !== 'inbox') return undefined;
    const timer = window.setTimeout(() => {
      if (!hasOpened.current) openMessage();
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [mode, openMessage]);

  if (mode === 'message') return <OpenGmailInterface />;

  return (
    <main className="flex min-h-screen items-center overflow-x-hidden bg-white text-[#202124]">
      <div className="mx-auto w-full max-w-[1240px]">
        <section aria-label="Gmail interface visual" className="overflow-x-auto bg-transparent">
          <div className="relative h-[629px] w-[1136px]">
            <HeroInboxVisual standalone onCaseOpen={openMessage} />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 text-[#202124] drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
              initial={{ left: 986, top: 560, opacity: 0 }}
              animate={{ left: [986, 986, 674], top: [560, 560, 190], opacity: [0, 1, 1] }}
              transition={{ duration: 0.85, times: [0, 0.18, 1], ease: 'easeOut' }}
            >
              <MousePointer2 className="h-7 w-7 fill-white" strokeWidth={1.8} />
              <motion.span
                className="absolute -left-1.5 -top-1.5 h-9 w-9 rounded-full border border-[#1A73E8]"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0, 0.7, 0], scale: [0.5, 0.5, 1, 1.25] }}
                transition={{ delay: 0.78, duration: 0.38, times: [0, 0.35, 0.65, 1] }}
              />
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
