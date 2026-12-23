import {
  Activity,
  Database,
  GitBranch,
  LayoutDashboard,
  Plug,
  Settings,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import type { HealthStatus } from '../../hooks/useHealth';
import { cn } from '../../utils/cn';
import { OrcaLogo } from './OrcaLogo';

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  end?: boolean;
  tag?: string;
}

const primaryNavItems: NavItem[] = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/datasets', label: 'Datasets', icon: Database },
  { to: '/workflows', label: 'Workflows', icon: GitBranch, tag: 'Preview' },
  { to: '/executions', label: 'Executions', icon: Activity, tag: 'Soon' },
  { to: '/connections', label: 'Connections', icon: Plug, tag: 'Soon' },
];

const secondaryNavItems: NavItem[] = [
  { to: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  healthStatus: HealthStatus;
  onNavigate?: () => void;
  onCloseMobile?: () => void;
}

function SidebarNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-[#123B56] text-white shadow-xs'
            : 'text-[#B6CCD9] hover:bg-[#123B56]/60 hover:text-white',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              className="absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r-full bg-[#00A6C7]"
              aria-hidden="true"
            />
          )}
          <Icon
            className={cn(
              'h-[17px] w-[17px] shrink-0 transition-colors duration-150',
              isActive
                ? 'text-[#00A6C7]'
                : 'text-[#7398AF] group-hover:text-[#DDF6F7]',
            )}
            aria-hidden="true"
          />
          <span className="flex-1 truncate">{item.label}</span>
          {item.tag && (
            <span
              className={cn(
                'rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase',
                isActive
                  ? 'bg-[#00A6C7]/20 text-[#DDF6F7] border border-[#00A6C7]/35'
                  : 'bg-[#0E2B41] text-[#8BB4CA] border border-[#1B4562]',
              )}
            >
              {item.tag}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

export function Sidebar({ healthStatus, onNavigate, onCloseMobile }: SidebarProps) {
  return (
    <div className="flex h-full flex-col border-r border-[#123B56] bg-[#071B2B] text-white">
      <div className="flex h-16 items-center justify-between border-b border-[#123B56] px-4">
        <NavLink
          to="/"
          onClick={onNavigate}
          className="rounded-lg focus-visible:outline-[#00A6C7]"
        >
          <OrcaLogo tone="on-dark" />
        </NavLink>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1.5 text-[#98B9CC] transition-colors hover:bg-[#123B56] hover:text-white lg:hidden cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Primary navigation">
        <p className="mb-2.5 px-3 text-[10.5px] font-semibold tracking-[0.1em] text-[#6B92AA] uppercase">
          Workspace
        </p>
        <div className="space-y-1">
          {primaryNavItems.map((item) => (
            <SidebarNavItem key={item.to} item={item} onNavigate={onNavigate} />
          ))}
        </div>

        <div className="my-5 border-t border-[#123B56]" />

        <p className="mb-2.5 px-3 text-[10.5px] font-semibold tracking-[0.1em] text-[#6B92AA] uppercase">
          System
        </p>
        <div className="space-y-1">
          {secondaryNavItems.map((item) => (
            <SidebarNavItem key={item.to} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>

      <div className="border-t border-[#123B56] p-3">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          className="flex items-center justify-between rounded-lg border border-[#16415E] bg-[#0B2438] px-3 py-2.5 text-xs transition-colors duration-150 hover:border-[#00A6C7]/50 hover:bg-[#103049]"
        >
          <span className="flex items-center gap-2 font-medium text-[#CFE2EC]">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                healthStatus === 'online' && 'bg-emerald-400',
                healthStatus === 'offline' && 'bg-rose-400',
                healthStatus === 'checking' && 'bg-amber-300 animate-pulse',
              )}
              aria-hidden="true"
            />
            Backend API
          </span>
          <span
            className={cn(
              'font-semibold',
              healthStatus === 'online' && 'text-emerald-300',
              healthStatus === 'offline' && 'text-rose-300',
              healthStatus === 'checking' && 'text-[#8BB4CA]',
            )}
          >
            {healthStatus === 'online'
              ? 'Online'
              : healthStatus === 'offline'
                ? 'Offline'
                : 'Checking…'}
          </span>
        </NavLink>
      </div>
    </div>
  );
}
