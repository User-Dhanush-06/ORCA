/**
 * Future-ready workflow graph types structured for seamless adoption
 * of React Flow (@xyflow/react) in later ORCA releases.
 */
export type WorkflowNodeCategory =
  | 'input'
  | 'profiling'
  | 'ai'
  | 'transformation'
  | 'validation'
  | 'export';

export type NodeAvailability = 'available-via-datasets' | 'planned';

export interface WorkflowNodeData {
  label: string;
  category: WorkflowNodeCategory;
  shortDescription: string;
  description: string;
  availability: NodeAvailability;
  inputs: string[];
  outputs: string[];
  plannedCapabilities: string[];
}

export interface WorkflowNodeBlueprint {
  id: string;
  type: 'orcaStage';
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

export interface WorkflowEdgeBlueprint {
  id: string;
  source: string;
  target: string;
}
