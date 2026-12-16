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
      <svg
        viewBox="0 0 64 64"
        className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-xl shadow-sm ring-1 ring-black/10"
        fill="none"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="12" fill="#153D2B" />
        {/* Earthy soil mound */}
        <path
          d="M14 48C20 43.8 26.5 42.5 32 42.5C37.5 42.5 44 43.8 50 48C44.5 51 38 52 32 52C26 52 19.5 51 14 48Z"
          fill="#8C7355"
        />
        <path
          d="M21 47C25.5 45.2 29.2 44.6 32 44.6C34.8 44.6 38.5 45.2 43 47"
          stroke="#5A4732"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Central stem */}
        <path
          d="M32 43.5V21"
          stroke="#68A86B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Left cotyledon leaf */}
        <path
          d="M32 34.5C24.5 32.8 18.8 27 17.5 18C26 19 31 24.5 32 31.8Z"
          fill="#68A86B"
        />
        {/* Right cotyledon leaf */}
        <path
          d="M32 34.5C39.5 32.8 45.2 27 46.5 18C38 19 33 24.5 32 31.8Z"
          fill="#86C688"
        />
        {/* Emerging center bud */}
        <path
          d="M32 23C29.4 18.2 30 13.5 32 10.8C34 13.5 34.6 18.2 32 23Z"
          fill="#DDF2E3"
        />
      </svg>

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
