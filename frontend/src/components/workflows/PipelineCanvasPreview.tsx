import type {
  WorkflowEdgeBlueprint,
  WorkflowNodeBlueprint,
} from '../../types/workflow';
import { cn } from '../../utils/cn';
import { nodeCategoryMeta } from './nodeCategoryMeta';
import {
  CANVAS_HEIGHT,
  CANVAS_NODE_HEIGHT,
  CANVAS_NODE_WIDTH,
  CANVAS_WIDTH,
} from './workflowBlueprint';

interface PipelineCanvasPreviewProps {
  nodes: WorkflowNodeBlueprint[];
  edges: WorkflowEdgeBlueprint[];
  selectedNodeId: string;
  zoom: number;
  onSelectNode: (nodeId: string) => void;
}

/**
 * Signature dark ocean dotted workflow canvas preview.
 * Uses exact node coordinates and SVG cubic Bézier directional connectors,
 * aligned for a future drop-in upgrade to React Flow (@xyflow/react).
 */
export function PipelineCanvasPreview({
  nodes,
  edges,
  selectedNodeId,
  zoom,
  onSelectNode,
}: PipelineCanvasPreviewProps) {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="workflow-ocean-canvas relative flex min-h-[380px] flex-1 flex-col overflow-hidden">
      {/* Subtle canvas status pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1E4B6B] bg-[#0B2336] px-3 py-1 text-[11px] font-medium text-[#B3D4E4]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00A6C7]" aria-hidden="true" />
          Blueprint Preview · Drag-and-drop editing &amp; execution planned
        </div>
        <span className="font-mono text-[11px] text-[#6B96AE]">
          {nodes.length} nodes · {edges.length} connections
        </span>
      </div>

      {/* Scrollable zoomable ocean graph viewport */}
      <div className="flex flex-1 items-center overflow-auto px-4 py-6">
        <div
          className="mx-auto shrink-0 transition-transform duration-150"
          style={{
            width: `${CANVAS_WIDTH * zoom}px`,
            height: `${CANVAS_HEIGHT * zoom}px`,
          }}
        >
          <div
            className="relative origin-top-left transition-transform duration-150"
            style={{
              width: `${CANVAS_WIDTH}px`,
              height: `${CANVAS_HEIGHT}px`,
              transform: `scale(${zoom})`,
            }}
          >
            {/* Directional SVG Bézier connector edges */}
            <svg
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="orca-arrow-muted"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M1,1 L7,4 L1,7 Z" fill="#3B6E91" />
                </marker>
                <marker
                  id="orca-arrow-active"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M1,1 L7,4 L1,7 Z" fill="#00A6C7" />
                </marker>
              </defs>

              {edges.map((edge) => {
                const source = nodeById.get(edge.source);
                const target = nodeById.get(edge.target);
                if (!source || !target) return null;

                const x1 = source.position.x + CANVAS_NODE_WIDTH;
                const y1 = source.position.y + CANVAS_NODE_HEIGHT / 2;
                const x2 = target.position.x - 4;
                const y2 = target.position.y + CANVAS_NODE_HEIGHT / 2;
                const dx = (x2 - x1) * 0.55;
                const pathData = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                const isConnectedToSelected =
                  edge.source === selectedNodeId || edge.target === selectedNodeId;

                return (
                  <g key={edge.id}>
                    <path
                      d={pathData}
                      fill="none"
                      stroke={isConnectedToSelected ? '#00A6C7' : '#2E5E7E'}
                      strokeOpacity={isConnectedToSelected ? 0.3 : 0.45}
                      strokeWidth={isConnectedToSelected ? 6 : 2}
                    />
                    <path
                      d={pathData}
                      fill="none"
                      stroke={isConnectedToSelected ? '#00A6C7' : '#4C82A6'}
                      strokeWidth={isConnectedToSelected ? 2.25 : 1.75}
                      strokeLinecap="round"
                      markerEnd={
                        isConnectedToSelected
                          ? 'url(#orca-arrow-active)'
                          : 'url(#orca-arrow-muted)'
                      }
                      className={isConnectedToSelected ? 'orca-edge-active' : undefined}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Interactive pipeline nodes */}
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
                  style={{
                    left: `${node.position.x}px`,
                    top: `${node.position.y}px`,
                    width: `${CANVAS_NODE_WIDTH}px`,
                    height: `${CANVAS_NODE_HEIGHT}px`,
                  }}
                  className={cn(
                    'group absolute flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer',
                    isSelected
                      ? 'border-[#00A6C7] bg-[#0F2E46] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-2 ring-[#00A6C7]/30'
                      : 'border-[#1E4B6B] bg-[#0B2438] shadow-[0_6px_20px_rgba(0,0,0,0.3)] hover:border-[#397499] hover:bg-[#0E2B42]',
                  )}
                >
                  {/* Category accent bar */}
                  <div
                    className="h-1 w-full shrink-0"
                    style={{ backgroundColor: meta.hex }}
                    aria-hidden="true"
                  />

                  {/* Simulated input / output handle ports */}
                  {index > 0 && (
                    <span
                      className={cn(
                        'pointer-events-none absolute top-1/2 -left-[6px] h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-colors',
                        isSelected
                          ? 'border-[#00A6C7] bg-[#DDF6F7]'
                          : 'border-[#4C82A6] bg-[#071B2B] group-hover:border-[#00A6C7]',
                      )}
                      aria-hidden="true"
                    />
                  )}
                  {index < nodes.length - 1 && (
                    <span
                      className={cn(
                        'pointer-events-none absolute top-1/2 -right-[6px] h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-colors',
                        isSelected
                          ? 'border-[#00A6C7] bg-[#DDF6F7]'
                          : 'border-[#4C82A6] bg-[#071B2B] group-hover:border-[#00A6C7]',
                      )}
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-lg border',
                          meta.darkIconClass,
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          'rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide',
                          isAvailable
                            ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                            : 'border-[#255475] bg-[#123B56]/75 text-[#9CC3D8]',
                        )}
                      >
                        {isAvailable ? 'Live' : 'Planned'}
                      </span>
                    </div>

                    <div>
                      <p className="text-[10.5px] font-semibold tracking-wider text-[#7BA4BD] uppercase">
                        Stage {index + 1} · {meta.label}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-white">
                        {node.data.label}
                      </h3>
                      <p className="mt-1 truncate text-xs text-[#98BDD2]">
                        {node.data.shortDescription}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom canvas legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#123B56]/80 px-5 py-2.5 text-[11px] text-[#759EB6]">
        <span>
          Click a node to highlight connected edges and inspect planned inputs/outputs.
        </span>
        <span className="font-mono text-[#5B86A1]">React Flow-compatible graph blueprint</span>
      </div>
    </div>
  );
}
