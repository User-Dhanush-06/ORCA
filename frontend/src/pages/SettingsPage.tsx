import { Moon, RefreshCw, Shield, Sun } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import type { AppShellOutletContext } from '../components/layout/AppShell';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorAlert } from '../components/ui/ErrorAlert';
import { env } from '../config/env';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../utils/cn';

export function SettingsPage() {
  const { health } = useOutletContext<AppShellOutletContext>();
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#111827] dark:text-[#EDF5F8]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#546E7F] dark:text-[#8CB3C8]">
          Manage workspace appearance and inspect the active backend API configuration.
        </p>
      </div>

      {/* Theme preference card */}
      <Card>
        <CardHeader
          title="Appearance"
          description="Choose between ORCA's crisp light workspace and deep ocean dark theme."
        />
        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTheme('light')}
            aria-pressed={theme === 'light'}
            className={cn(
              'flex items-center gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer',
              theme === 'light'
                ? 'border-[#00A6C7] bg-[#DDF6F7]/45 ring-2 ring-[#00A6C7]/20'
                : 'border-[#DDE8EC] bg-white hover:border-[#B2D3DE] dark:border-[#1E435D] dark:bg-[#0B1B29] dark:hover:border-[#2C5B7A]',
            )}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6E8EC] bg-white text-[#007F9B]">
              <Sun className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#111827] dark:text-white">Light Theme</p>
              <p className="text-xs text-[#5B7485] dark:text-[#86ADC2]">
                White workspace, navy sidebar, sea-blue accents.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={cn(
              'flex items-center gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer',
              theme === 'dark'
                ? 'border-[#00A6C7] bg-[#123B56]/70 ring-2 ring-[#00A6C7]/25'
                : 'border-[#DDE8EC] bg-white hover:border-[#B2D3DE] dark:border-[#1E435D] dark:bg-[#0B1B29]',
            )}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E4F70] bg-[#071B2B] text-[#00A6C7]">
              <Moon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#111827] dark:text-white">Dark Theme</p>
              <p className="text-xs text-[#5B7485] dark:text-[#86ADC2]">
                Deep ocean navy surfaces tuned for long sessions.
              </p>
            </div>
          </button>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Backend API Connection"
          description="Configured via the VITE_API_BASE_URL environment variable."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void health.recheck()}
              isLoading={health.status === 'checking'}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Test connection
            </Button>
          }
        />

        <div className="space-y-4 p-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                API Base URL
              </dt>
              <dd className="mt-1 font-mono text-sm text-[#111827] break-all dark:text-[#DCECF2]">
                {env.apiBaseUrl}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
                Health Check Status
              </dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2">
                {health.status === 'online' && (
                  <Badge variant="success" dot>
                    Online ({health.health?.status ?? 'UP'})
                  </Badge>
                )}
                {health.status === 'offline' && (
                  <Badge variant="danger" dot>
                    Offline
                  </Badge>
                )}
                {health.status === 'checking' && (
                  <Badge variant="neutral" dot>
                    Checking…
                  </Badge>
                )}
                {health.health?.message && (
                  <span className="text-xs text-[#5B7485] dark:text-[#86ADC2]">
                    {health.health.message}
                  </span>
                )}
              </dd>
            </div>
          </dl>

          {health.error && (
            <ErrorAlert
              title="Health check failed"
              message={health.error.message}
              details={health.error.details}
            />
          )}
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Upload Constraints"
          description="Frontend pre-checks matching current Spring Boot rules. Backend validation remains authoritative."
        />
        <dl className="grid grid-cols-1 divide-y divide-[#E7EFF2] sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-[#152D40]">
          <div className="px-5 py-4">
            <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Accepted file format
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[#111827] dark:text-white">
              .csv
            </dd>
          </div>
          <div className="px-5 py-4">
            <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Maximum file size
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111827] dark:text-white">50 MB</dd>
          </div>
          <div className="px-5 py-4">
            <dt className="text-xs font-medium text-[#5B7485] dark:text-[#86ADC2]">
              Multipart field name
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[#111827] dark:text-white">
              file
            </dd>
          </div>
        </dl>
      </Card>

      <Card>
        <CardHeader
          title="Workspace & Access"
          description="Authentication, roles, API tokens, and retention settings."
          action={<Badge variant="planned">Coming Soon</Badge>}
        />
        <EmptyState
          icon={<Shield className="h-5 w-5" />}
          title="Workspace settings are planned"
          description="User accounts, role-based permissions, audit retention, and API key management will be available in a future release."
          className="py-10"
        />
      </Card>
    </div>
  );
}
