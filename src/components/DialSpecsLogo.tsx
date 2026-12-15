import { useId } from 'react';

interface DialSpecsLogoProps {
  variant?: 'full' | 'compact' | 'icon';
  tone?: 'dark' | 'light';
  className?: string;
}

export function DialSpecsLogo({
  variant = 'full',
  tone = 'dark',
  className = '',
}: DialSpecsLogoProps) {
  const uid = useId().replace(/:/g, '');
  const rimId = `ds-rim-${uid}`;
  const bevelId = `ds-bevel-${uid}`;
  const swooshId = `ds-swoosh-${uid}`;

  const isLight = tone === 'light';
  const isFull = variant === 'full';
  const isIcon = variant === 'icon';

  const markSizeClass = isIcon
    ? 'w-9 h-9'
    : isFull
    ? 'w-10 h-10 sm:w-11 sm:h-11'
    : 'w-[37px] h-[37px] min-[360px]:w-[38px] min-[360px]:h-[38px]';

  const dialTextColor = isLight ? 'text-[#0B1120]' : 'text-white';
  const specsGradient = isLight
    ? 'bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#9333EA]'
    : 'bg-gradient-to-r from-[#00C6FF] via-[#3B82F6] to-[#D946EF]';
  const taglineColor = isLight ? 'text-[#334155]' : 'text-[#E2E8F0]';

  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2 shrink-0 select-none ${className}`}>
      <svg
        viewBox="0 0 128 128"
        fill="none"
        aria-hidden="true"
        className={`${markSizeClass} shrink-0`}
      >
        <defs>
          <linearGradient id={rimId} x1="24" y1="16" x2="104" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#0284C7' : '#00E5FF'} />
            <stop offset="48%" stopColor="#2563EB" />
            <stop offset="100%" stopColor={isLight ? '#9333EA' : '#C026D3'} />
          </linearGradient>
          <linearGradient id={bevelId} x1="80" y1="18" x2="104" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={swooshId} x1="12" y1="74" x2="116" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#06B6D4' : '#00E5FF'} />
            <stop offset="45%" stopColor="#2563EB" />
            <stop offset="100%" stopColor={isLight ? '#A855F7' : '#D946EF'} />
          </linearGradient>
        </defs>

        <g transform="rotate(13 64 64)">
          <rect x="39" y="16" width="58" height="96" rx="13" fill={`url(#${bevelId})`} opacity="0.9" />
          <rect
            x="33"
            y="16"
            width="58"
            height="96"
            rx="13"
            fill={isLight ? '#0B1120' : '#070C1E'}
            stroke={`url(#${rimId})`}
            strokeWidth="6"
          />
          <rect x="53.5" y="24.5" width="17" height="4.5" rx="2.25" fill="#22D3EE" />
          <rect x="42.5" y="61" width="9.5" height="20" rx="3" fill="#F8FAFC" />
          <rect x="56" y="51.5" width="9.5" height="29.5" rx="3" fill="#F8FAFC" />
          <rect x="69.5" y="40" width="9.5" height="41" rx="3" fill="#F8FAFC" />
        </g>

        <path
          d="M24 46C6 83 52 103 114 49C74 85 24 79 24 46Z"
          fill={`url(#${swooshId})`}
        />
      </svg>

      {!isIcon && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display italic font-extrabold tracking-[-0.03em] whitespace-nowrap leading-none ${
              isFull
                ? 'text-[1.35rem] sm:text-[1.45rem]'
                : 'text-[1.26rem] min-[360px]:text-[1.3rem]'
            }`}
          >
            <span className={dialTextColor}>Dial</span>
            <span className={`${specsGradient} bg-clip-text text-transparent pr-[0.08em]`}>
              Specs
            </span>
          </span>

          {isFull && (
            <span className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-4 rounded-full bg-gradient-to-r from-transparent to-[#22D3EE]"
              />
              <span
                className={`text-[0.65rem] font-medium italic tracking-[0.03em] ${taglineColor}`}
              >
                Explore Technology.
              </span>
              <span
                aria-hidden="true"
                className="h-[1.5px] w-4 rounded-full bg-gradient-to-r from-[#C026D3] to-transparent"
              />
            </span>
          )}
        </span>
      )}
    </span>
  );
}
