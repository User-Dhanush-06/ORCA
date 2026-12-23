import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-0.5 transition-colors duration-200 cursor-pointer',
        isDark
          ? 'border-[#1F5170] bg-[#123B56]'
          : 'border-[#CFE0E6] bg-[#EDF4F7] hover:border-[#00A6C7]/60',
      )}
    >
      <span
        className={cn(
          'flex h-6.5 w-6.5 items-center justify-center rounded-full shadow-xs transition-transform duration-200',
          isDark
            ? 'translate-x-[23px] bg-[#00A6C7] text-[#071B2B]'
            : 'translate-x-0 bg-white text-[#123B56]',
        )}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
