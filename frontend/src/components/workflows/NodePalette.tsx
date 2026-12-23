import type { WorkflowNodeBlueprint } from '../../types/workflow';
import { cn } from '../../utils/cn';
import { nodeCategoryMeta } from './nodeCategoryMeta';

interface NodePaletteProps {
  nodes: WorkflowNodeBlueprint[];
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

export function NodePalette({ nodes, selectedNodeId, onSelectNode }: NodePaletteProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#163F5C] bg-[#0A2032] text-white lg:w-64 lg:border-r lg:border-b-0">
      <div className="border-b border-[#163F5C] px-4 py-3.5">
        <h2 className="text-[11px] font-semibold tracking-[0.1em] text-[#8BB4CA] uppercase">
          Pipeline Nodes
        </h2>
        <p className="mt-0.5 text-xs text-[#6E97B0]">
          Click any node to inspect its configuration blueprint.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto">
        {nodes.map((node, index) => {
          const meta = nodeCategoryMeta[node.data.category];
          const Icon = meta.icon;
          const isSelected = node.id === selectedNodeId;
          const isAvailable = node.data.availability === 'available-via-datasets';

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(node.id)}
              className={cn(
                'group relative flex shrink-0 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-all duration-150 cursor-pointer lg:w-full',
                isSelected
                  ? 'border-[#00A6C7]/70 bg-[#123B56] text-white shadow-xs'
                  : 'border-[#163B57] bg-[#0C263B] text-[#C5DAE6] hover:border-[#24567A] hover:bg-[#103049]',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border',
                  meta.darkIconClass,
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="font-mono text-[10.5px] text-[#6B93AB]">
                    0{index + 1}
                  </span>
                  <span className="truncate text-xs font-semibold text-white">
                    {node.data.label}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[11px]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: isAvailable ? '#34D399' : meta.hex }}
                    aria-hidden="true"
                  />
                  <span className={isAvailable ? 'text-emerald-300' : 'text-[#83ABC0]'}>
                    {isAvailable ? 'Live in Datasets' : meta.label}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
