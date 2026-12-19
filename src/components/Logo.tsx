import React from 'react';
import { siteConfig } from '../config/siteConfig';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="adamsLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#adamsLogoGrad)" />
        <path
          d="M32 14L14 48H22.5L26 40.5H38L41.5 48H50L32 14ZM29 34L32 27.2L35 34H29Z"
          fill="#FFFFFF"
        />
        <circle cx="48" cy="18" r="5" fill="#F59E0B" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#172554]'
          }`}
        >
          {siteConfig.name.split(' ')[0]}{' '}
          <span className={isLight ? 'text-[#F59E0B]' : 'text-[#1E40AF]'}>
            {siteConfig.name.split(' ').slice(1).join(' ')}
          </span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.14em] mt-0.5 ${
            isLight ? 'text-blue-100/80' : 'text-[#64748B]'
          }`}
        >
          Tuition Academy
        </span>
      </span>
    </span>
  );
};
