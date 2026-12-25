import React from 'react';

export const BrandLogo = ({ size = 'md', showWordmark = true, className = '' }) => {
  const boxSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-xl',
    lg: 'text-2xl',
  };

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap flex-shrink-0 ${className}`}>
      <span
        className={`${boxSizes[size]} bg-gradient-to-br from-[#4F8CFF] via-[#5E7BFF] to-[#8B7CFF] flex items-center justify-center text-white shadow-brand ring-1 ring-white/25 flex-shrink-0`}
      >
        <svg
          className={iconSizes[size]}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="10.5" cy="10.5" r="2.2" fill="currentColor" fillOpacity="0.45" />
          <path
            d="M15.2 15.2L20 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className={`${textSizes[size]} font-extrabold font-display tracking-tight text-ink`}>
          SmartLens{' '}
          <span className="bg-gradient-to-r from-[#3B7BF6] to-[#7461E8] dark:from-[#4F8CFF] dark:to-[#8B7CFF] bg-clip-text text-transparent">
            AI
          </span>
        </span>
      )}
    </span>
  );
};
