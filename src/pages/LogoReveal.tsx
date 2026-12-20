import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, ArrowLeft, Download } from 'lucide-react';
import { LogoRevealStage } from '../components/LogoRevealStage';
import { BUSINESS_INFO } from '../data/businessInfo';

export const LogoRevealPage: React.FC = () => {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Logo Formation Reveal | Shivayana Greens';
  }, []);

  return (
    <main className="pt-28 pb-24 bg-[#FAF8F1] min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#286B45] hover:text-[#153D2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-6 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
            {BUSINESS_INFO.brandName} • {BUSINESS_INFO.descriptor}
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B]">
            Logo Formation Animation
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#202820]/75 max-w-xl mx-auto">
            3.0-second logo formation video with {BUSINESS_INFO.brandName} popping in at
            1.25 seconds beneath the emblem.
          </p>
        </div>

        {/* Stage Canvas */}
        <div className="mt-10 mx-auto flex flex-col items-center justify-center rounded-3xl bg-[#F1EDE3] p-6 sm:p-10 shadow-sm ring-1 ring-[#153D2B]/10">
          <LogoRevealStage
            key={replayKey}
            replayKey={replayKey}
            maxWidthClass="max-w-lg"
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#153D2B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#286B45] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Replay Animation (3.0s)
            </button>

            <a
              href="/logo-reveal.mp4"
              download="shivayana-greens-logo-reveal.mp4"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#153D2B]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#153D2B] hover:bg-[#F1F8F0] transition-colors"
            >
              <Download className="h-4 w-4 text-[#286B45]" />
              Download 3s MP4
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};
