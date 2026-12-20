import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoRevealStage } from './LogoRevealStage';

const INTRO_SESSION_KEY = 'shivayana_intro_played_v1';

export const LogoIntroOverlay: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    // Safety fallback in case video stalls or autoplay is blocked
    const timer = window.setTimeout(dismiss, 3800);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F1EDE3] px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Shivayana Greens Brand Intro"
        >
          <LogoRevealStage
            maxWidthClass="max-w-md sm:max-w-lg"
            onComplete={() => {
              window.setTimeout(dismiss, 350);
            }}
          />

          <button
            type="button"
            onClick={dismiss}
            aria-label="Skip intro"
            className="mt-8 rounded-full border border-[#153D2B]/20 bg-white/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#153D2B] hover:bg-white transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
