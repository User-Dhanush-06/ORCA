import { cn } from '../../utils/cn';

interface OrcaLogoProps {
  compact?: boolean;
  tone?: 'on-dark' | 'on-light';
  className?: string;
}

/**
 * Original whale/orca-inspired mark paired with the ORCA wordmark.
 * Evokes a breaching orca silhouette over a calm ocean wave curve.
 */
export function OrcaLogo({
  compact = false,
  tone = 'on-dark',
  className,
}: OrcaLogoProps) {
  const isDarkSurface = tone === 'on-dark';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-150',
          isDarkSurface
            ? 'bg-[#123B56] border-[#1F567A] text-[#00A6C7]'
            : 'bg-[#071B2B] border-[#123B56] text-[#00A6C7]',
        )}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Orca body & dorsal fin silhouette */}
          <path
            d="M4.5 19.6C6.4 13.6 11.7 10.2 17.8 10.5C19 7.8 20.6 5.9 22.2 5.2C21.8 7.5 22.2 9.5 23.4 11.1C25.3 12.4 26.7 14.3 27.3 16.4C24.7 15.7 22.2 15.9 19.8 17C17 18.2 14.5 19.9 10.8 19.9C8.5 19.9 6.6 19.5 5.2 18.8C4.9 19 4.7 19.3 4.5 19.6Z"
            fill="currentColor"
          />
          {/* Subtle belly patch / eye marking */}
          <path
            d="M21.4 14.5C22.4 14.1 23.6 14.2 24.4 14.9C23.5 15.3 22.4 15.4 21.4 15.1V14.5Z"
            fill="#FFFFFF"
            opacity="0.92"
          />
          {/* Minimal ocean surface swell */}
          <path
            d="M5.5 24.4C9.2 25.9 12.5 25.9 16 24.4C19.5 22.9 22.8 22.9 26.5 24.4"
            stroke="#DDF6F7"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'text-[16px] font-bold tracking-[0.06em]',
              isDarkSurface ? 'text-white' : 'text-[#071B2B]',
            )}
          >
            ORCA
          </span>
          <span
            className={cn(
              'mt-0.5 text-[10.5px] font-medium tracking-wide',
              isDarkSurface ? 'text-[#8EC9D8]' : 'text-[#4B6678]',
            )}
          >
            Workflow Platform
          </span>
        </div>
      )}
    </div>
  );
}
