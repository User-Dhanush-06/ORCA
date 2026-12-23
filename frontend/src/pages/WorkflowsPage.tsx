import { useState } from 'react';
import { GitBranch, Lock, Minus, Play, Plus, RotateCcw } from 'lucide-react';
import { ExecutionLogDrawer } from '../components/workflows/ExecutionLogDrawer';
import { NodeInspectorPreview } from '../components/workflows/NodeInspectorPreview';
import { NodePalette } from '../components/workflows/NodePalette';
import { PipelineCanvasPreview } from '../components/workflows/PipelineCanvasPreview';
import {
  PIPELINE_EDGES,
  PIPELINE_NODES,
} from '../components/workflows/workflowBlueprint';

const MIN_ZOOM = 0.7;
const MAX_ZOOM = 1.15;
const ZOOM_STEP = 0.15;

export function WorkflowsPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(PIPELINE_NODES[0].id);
  const [zoom, setZoom] = useState<number>(0.9);

  const selectedNode =
    PIPELINE_NODES.find((node) => node.id === selectedNodeId) ?? PIPELINE_NODES[0];

  const handleZoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleZoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleResetZoom = () => setZoom(0.9);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col bg-[#071B2B]">
      {/* Dark ocean workflow toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#163F5C] bg-[#0A2236] px-4 py-3 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00A6C7]/40 bg-[#123B56] text-[#00A6C7]">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-sm font-semibold text-white">
                ORCA Data Pipeline Blueprint
              </h1>
              <span className="rounded-full border border-[#00A6C7]/40 bg-[#00A6C7]/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#8EE6F5]">
                Non-Executable Preview
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[#8BB4CA]">
              Dataset Input → Data Profiling → AI Analysis → Transformation → Validation → Export
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Preview zoom controls */}
          <div
            className="inline-flex items-center rounded-lg border border-[#1E4B6B] bg-[#081C2C] p-0.5"
            aria-label="Canvas zoom controls"
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              className="rounded-md p-1.5 text-[#9AC5DA] transition-colors hover:bg-[#123B56] hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Zoom out"
              title="Zoom out"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[3rem] text-center font-mono text-xs text-[#DCECF2] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              className="rounded-md p-1.5 text-[#9AC5DA] transition-colors hover:bg-[#123B56] hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Zoom in"
              title="Zoom in"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="rounded-md p-1.5 text-[#9AC5DA] transition-colors hover:bg-[#123B56] hover:text-white cursor-pointer"
              aria-label="Reset zoom"
              title="Reset zoom"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>

          <span className="hidden items-center gap-1.5 rounded-lg border border-[#1E4B6B] bg-[#081C2C] px-2.5 py-1.5 text-xs text-[#8BB4CA] sm:inline-flex">
            <Lock className="h-3 w-3 text-[#5E8BA4]" aria-hidden="true" />
            Read-only
          </span>

          <button
            type="button"
            disabled
            title="Workflow execution engine is planned for a future release"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#24567A] bg-[#123B56]/60 px-3 text-xs font-medium text-[#8EB7CD] cursor-not-allowed"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            Run (Coming Soon)
          </button>
        </div>
      </div>

      {/* Main 3-panel visual editor shell */}
      <div className="flex min-h-[420px] flex-1 flex-col lg:flex-row">
        <NodePalette
          nodes={PIPELINE_NODES}
          selectedNodeId={selectedNode.id}
          onSelectNode={setSelectedNodeId}
        />

        <PipelineCanvasPreview
          nodes={PIPELINE_NODES}
          edges={PIPELINE_EDGES}
          selectedNodeId={selectedNode.id}
          zoom={zoom}
          onSelectNode={setSelectedNodeId}
        />

        <NodeInspectorPreview node={selectedNode} />
      </div>

      {/* Bottom collapsible dark execution logs dock */}
      <ExecutionLogDrawer />
    </div>
  );
}
