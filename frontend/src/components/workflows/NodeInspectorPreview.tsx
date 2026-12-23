import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { WorkflowNodeBlueprint } from '../../types/workflow';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';
import { nodeCategoryMeta } from './nodeCategoryMeta';

interface NodeInspectorPreviewProps {
  node: WorkflowNodeBlueprint;
}

export function NodeInspectorPreview({ node }: NodeInspectorPreviewProps) {
  const meta = nodeCategoryMeta[node.data.category];
  const Icon = meta.icon;
  const isAvailable = node.data.availability === 'available-via-datasets';

  return (
    <aside className="flex w-full shrink-0 flex-col border-t border-[#DDE8EC] bg-white transition-colors duration-150 lg:w-80 lg:border-t-0 lg:border-l dark:border-[#163F5C] dark:bg-[#0B2032]">
      {/* Colored accent top stripe matching selected node category */}
      <div className="h-1 w-full shrink-0" style={{ backgroundColor: meta.hex }} aria-hidden="true" />

      <div className="border-b border-[#E5EEF1] px-4 py-3.5 dark:border-[#163F5C]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[11px] font-semibold tracking-[0.1em] text-[#5B7485] uppercase dark:text-[#86ADC2]">
            Configuration Panel
          </h2>
          <Badge variant="planned">Read-only</Badge>
        </div>
        <p className="mt-0.5 text-xs text-[#647C8B] dark:text-[#7DA2B8]">
          Node inspector preview (non-editable in Prototype 1)
        </p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
              meta.inspectorIconClass,
            )}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-[#647C8B] uppercase dark:text-[#86ADC2]">
              {meta.label}
            </p>
            <h3 className="text-sm font-semibold text-[#111827] dark:text-white">
              {node.data.label}
            </h3>
            <div className="mt-1.5">
              <Badge variant={isAvailable ? 'success' : 'planned'} dot>
                {isAvailable ? 'Managed in Datasets' : 'Planned Capability'}
              </Badge>
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#476273] dark:text-[#A3C4D6]">
          {node.data.description}
        </p>

        <div className="space-y-3 border-t border-[#E7EFF2] pt-4 dark:border-[#183C57]">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#5B7485] uppercase dark:text-[#86ADC2]">
              Expected Inputs
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {node.data.inputs.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[#DCE8EC] bg-[#F4F9FA] px-3 py-2 text-xs font-medium text-[#123B56] dark:border-[#1B4562] dark:bg-[#081A2A] dark:text-[#C5DCE6]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#5B7485] uppercase dark:text-[#86ADC2]">
              Expected Outputs
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {node.data.outputs.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[#DCE8EC] bg-[#F4F9FA] px-3 py-2 text-xs font-medium text-[#123B56] dark:border-[#1B4562] dark:bg-[#081A2A] dark:text-[#C5DCE6]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E7EFF2] pt-4 dark:border-[#183C57]">
          <p className="text-[11px] font-semibold tracking-wider text-[#5B7485] uppercase dark:text-[#86ADC2]">
            Planned Capabilities
          </p>
          <ul className="mt-2.5 space-y-2">
            {node.data.plannedCapabilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#4E697A] dark:text-[#9AC0D4]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A6C7]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {isAvailable && (
          <div className="rounded-xl border border-[#B2E6EC] bg-[#DDF6F7]/70 p-3.5 dark:border-[#00A6C7]/35 dark:bg-[#00A6C7]/10">
            <p className="text-xs font-semibold text-[#0B6378] dark:text-[#7CE0F2]">
              Available today
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#123B56] dark:text-[#BBDCE8]">
              Upload, inspect, download, and delete CSV datasets from the Datasets workspace.
            </p>
            <Link
              to="/datasets"
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#007F9B] transition-colors hover:text-[#071B2B] dark:text-[#00A6C7] dark:hover:text-[#DDF6F7]"
            >
              Open Datasets
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
