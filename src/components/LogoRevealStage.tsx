import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/businessInfo';

interface LogoRevealStageProps {
  replayKey?: number;
  onComplete?: () => void;
  maxWidthClass?: string;
}

export const LogoRevealStage: React.FC<LogoRevealStageProps> = ({
  replayKey = 0,
  onComplete,
  maxWidthClass = 'max-w-lg',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showBrandName, setShowBrandName] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Autoplay fallback: still reveal brand name at 1.25s
        });
      }
    }

    const fallbackTimer = window.setTimeout(() => {
      setShowBrandName(true);
    }, 1250);

    return () => {
      window.clearTimeout(fallbackTimer);
    };
  }, [replayKey]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= 1.25 && !showBrandName) {
      setShowBrandName(true);
    }
  };

  return (
    <div className={`w-full ${maxWidthClass} mx-auto flex flex-col items-center`}>
      <div className="w-full max-w-[320px] sm:max-w-[360px] overflow-hidden bg-[#F1EDE3]">
        <video
          key={replayKey}
          ref={videoRef}
          src="/logo-reveal.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            setShowBrandName(true);
            onComplete?.();
          }}
          className="w-full aspect-square object-contain bg-[#F1EDE3]"
        />
      </div>

      {/* Brand name pops in at 1.25 seconds under the logo */}
      <div className="mt-2 min-h-[76px] flex flex-col items-center justify-start">
        {showBrandName && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-[0.14em] text-[#153D2B]">
              {BUSINESS_INFO.brandName}
            </p>
            <p className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#286B45]">
              {BUSINESS_INFO.descriptor}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
