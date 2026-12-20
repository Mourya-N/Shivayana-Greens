import React from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
}) => {
  const isLightText = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <img
        src="/brand-logo.png"
        alt={`${BUSINESS_INFO.brandName} logo`}
        width={44}
        height={44}
        className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-xl bg-white object-contain p-0.5 shadow-sm ring-1 ring-black/10"
      />

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] sm:text-xl font-bold tracking-[0.04em] sm:tracking-[0.06em] whitespace-nowrap ${
            isLightText ? 'text-white' : 'text-[#153D2B]'
          }`}
        >
          {BUSINESS_INFO.brandName}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[8.5px] sm:text-[10px] font-semibold tracking-[0.13em] sm:tracking-[0.22em] uppercase whitespace-nowrap ${
              isLightText ? 'text-[#DDF2E3]' : 'text-[#286B45]'
            }`}
          >
            {BUSINESS_INFO.descriptor}
          </span>
        )}
      </div>
    </div>
  );
};
