import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useHealth } from '../../hooks/useHealth';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export interface AppShellOutletContext {
  health: ReturnType<typeof useHealth>;
}

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const health = useHealth();

  const isFullHeightRoute = pathname.startsWith('/workflows');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="flex h-full min-h-screen bg-[#F4F8FA] text-[#111827] transition-colors duration-150 dark:bg-[#081521] dark:text-[#E6F1F5]">
      {/* Desktop persistent deep navy sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">
          <Sidebar healthStatus={health.status} />
        </div>
      </aside>

      {/* Mobile slide-over navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#071B2B]/65 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-64 max-w-[82vw] shadow-2xl">
            <Sidebar
              healthStatus={health.status}
              onNavigate={() => setMobileMenuOpen(false)}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main
          className={
            isFullHeightRoute
              ? 'flex min-h-0 flex-1 flex-col'
              : 'flex-1 px-4 py-7 sm:px-6 lg:px-8'
          }
        >
          {isFullHeightRoute ? (
            <Outlet context={{ health } satisfies AppShellOutletContext} />
          ) : (
            <div className="mx-auto w-full max-w-6xl">
              <Outlet context={{ health } satisfies AppShellOutletContext} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
