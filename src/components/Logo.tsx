import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLightText = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={isLightText ? '#162022' : '#090D0E'}
        />
        <path
          d="M18 7.5L27.5 27.5H23L18 16.6L13 27.5H8.5L18 7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M14.7 22.75H21.3L18 16.2L14.7 22.75Z"
          fill="#0D9488"
        />
        <rect x="16.75" y="25.25" width="2.5" height="2.5" rx="0.5" fill="#2DD4BF" />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
          isLightText ? 'text-white' : 'text-[#0F171A]'
        }`}
      >
        Azmora Technologies
      </span>
    </span>
  );
};
