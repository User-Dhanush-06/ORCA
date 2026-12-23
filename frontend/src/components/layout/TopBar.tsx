import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import { ThemeToggle } from '../ui/ThemeToggle';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

function getPageMeta(pathname: string): { title: string; subtitle?: string } {
  if (pathname === '/') return { title: 'Overview', subtitle: 'Workspace summary' };
  if (pathname === '/datasets') return { title: 'Datasets', subtitle: 'CSV management' };
  if (pathname.startsWith('/datasets/')) return { title: 'Dataset Details' };
  if (pathname.startsWith('/workflows')) {
    return { title: 'Workflows', subtitle: 'Visual pipeline blueprint' };
  }
  if (pathname.startsWith('/executions')) return { title: 'Executions' };
  if (pathname.startsWith('/connections')) return { title: 'Connections' };
  if (pathname.startsWith('/settings')) return { title: 'Settings' };
  return { title: 'ORCA' };
}

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const { pathname } = useLocation();
  const { title, subtitle } = getPageMeta(pathname);
  const isPreviewRoute =
    pathname.startsWith('/workflows') ||
    pathname.startsWith('/executions') ||
    pathname.startsWith('/connections');

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-[#DDE8EC] bg-white px-4 transition-colors duration-150 sm:px-6 dark:border-[#183246] dark:bg-[#0B1B29]">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg p-1.5 text-[#375162] transition-colors hover:bg-[#EDF4F7] hover:text-[#071B2B] lg:hidden cursor-pointer dark:text-[#A9C7D8] dark:hover:bg-[#123B56] dark:hover:text-white"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-[15px] font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
            {title}
          </span>
          {subtitle && (
            <span className="hidden truncate text-xs text-[#647C8B] sm:inline dark:text-[#7DA2B8]">
              / {subtitle}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isPreviewRoute && <Badge variant="planned">Preview</Badge>}
        <Badge variant="blue" className="hidden sm:inline-flex">
          Prototype 1
        </Badge>
        <div className="h-5 w-px bg-[#DDE8EC] dark:bg-[#183246]" aria-hidden="true" />
        <ThemeToggle />
      </div>
    </header>
  );
}
