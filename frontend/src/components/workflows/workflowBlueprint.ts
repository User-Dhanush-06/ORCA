import type {
  WorkflowEdgeBlueprint,
  WorkflowNodeBlueprint,
} from '../../types/workflow';

export const CANVAS_NODE_WIDTH = 224;
export const CANVAS_NODE_HEIGHT = 148;
export const CANVAS_STAGE_GAP = 56;
export const CANVAS_PADDING_X = 36;
export const CANVAS_WIDTH =
  CANVAS_PADDING_X * 2 + 6 * CANVAS_NODE_WIDTH + 5 * CANVAS_STAGE_GAP;
export const CANVAS_HEIGHT = 310;

const xForStage = (index: number) =>
  CANVAS_PADDING_X + index * (CANVAS_NODE_WIDTH + CANVAS_STAGE_GAP);

/**
 * Static blueprint representing ORCA's planned end-to-end data engineering pipeline.
 * Node and edge shapes align with React Flow (@xyflow/react) conventions so this
 * preview can evolve directly into the interactive workflow editor.
 */
export const PIPELINE_NODES: WorkflowNodeBlueprint[] = [
  {
    id: 'dataset-input',
    type: 'orcaStage',
    position: { x: xForStage(0), y: 62 },
    data: {
      label: 'Dataset Input',
      category: 'input',
      shortDescription: 'Ingest raw CSV datasets',
      description:
        'Selects an uploaded dataset as the starting source of a data engineering workflow. In Prototype 1, CSV upload, metadata retrieval, download, and deletion are live in the Datasets section.',
      availability: 'available-via-datasets',
      inputs: ['Uploaded CSV file (.csv)'],
      outputs: ['Raw tabular dataset reference'],
      plannedCapabilities: [
        'Select managed datasets directly from ORCA storage',
        'Support future database, object storage, and SFTP sources',
        'Pin dataset version snapshots for reproducible runs',
      ],
    },
  },
  {
    id: 'data-profiling',
    type: 'orcaStage',
    position: { x: xForStage(1), y: 100 },
    data: {
      label: 'Data Profiling',
      category: 'profiling',
      shortDescription: 'Inspect schema & distributions',
      description:
        'Automatically inspects columns, inferred types, null rates, duplicates, and basic value distributions so data issues are visible before transformation.',
      availability: 'planned',
      inputs: ['Raw tabular dataset reference'],
      outputs: ['Schema definition', 'Statistical profile report'],
      plannedCapabilities: [
        'Infer column data types and constraints',
        'Measure missing values, uniqueness, and anomalies',
        'Surface profiling reports in Dataset Details',
      ],
    },
  },
  {
    id: 'ai-analysis',
    type: 'orcaStage',
    position: { x: xForStage(2), y: 62 },
    data: {
      label: 'AI Analysis',
      category: 'ai',
      shortDescription: 'Recommend cleaning & rules',
      description:
        'Reviews the dataset profile to surface explainable anomalies and propose deterministic cleaning and transformation steps for human review before execution.',
      availability: 'planned',
      inputs: ['Schema definition', 'Statistical profile report'],
      outputs: ['Analysis findings', 'Proposed transform plan'],
      plannedCapabilities: [
        'Identify outliers, format drift, and missingness patterns',
        'Recommend imputation, deduplication, and normalization rules',
        'Require explicit user approval before applying changes',
      ],
    },
  },
  {
    id: 'transformation',
    type: 'orcaStage',
    position: { x: xForStage(3), y: 100 },
    data: {
      label: 'Transformation',
      category: 'transformation',
      shortDescription: 'Execute deterministic steps',
      description:
        'Runs approved, repeatable transformation operations against the dataset in a controlled execution environment with full step lineage.',
      availability: 'planned',
      inputs: ['Raw tabular dataset reference', 'Approved transform plan'],
      outputs: ['Transformed dataset artifact', 'Transformation log'],
      plannedCapabilities: [
        'Rename, cast, filter, trim, merge, and deduplicate columns',
        'Re-run deterministic recipes reliably across new uploads',
        'Record step-level metrics and audit logs',
      ],
    },
  },
  {
    id: 'validation',
    type: 'orcaStage',
    position: { x: xForStage(4), y: 62 },
    data: {
      label: 'Validation',
      category: 'validation',
      shortDescription: 'Verify quality & contracts',
      description:
        'Checks the transformed output against expected schema rules, uniqueness constraints, and quality thresholds before allowing downstream export.',
      availability: 'planned',
      inputs: ['Transformed dataset artifact', 'Validation rule suite'],
      outputs: ['Validation report', 'Pass/fail gate status'],
      plannedCapabilities: [
        'Enforce non-null, range, regex, and uniqueness checks',
        'Block invalid outputs from exporting automatically',
        'Generate shareable data quality reports',
      ],
    },
  },
  {
    id: 'export',
    type: 'orcaStage',
    position: { x: xForStage(5), y: 100 },
    data: {
      label: 'Export',
      category: 'export',
      shortDescription: 'Deliver validated output',
      description:
        'Publishes validated datasets to downloadable files, databases, or cloud storage destinations once all upstream checks pass.',
      availability: 'planned',
      inputs: ['Validated dataset artifact'],
      outputs: ['Exported CSV/Parquet file or destination table'],
      plannedCapabilities: [
        'Export processed CSV and Parquet artifacts',
        'Write back to connected PostgreSQL or cloud storage',
        'Notify downstream workflows on completion',
      ],
    },
  },
];

export const PIPELINE_EDGES: WorkflowEdgeBlueprint[] = [
  { id: 'e-input-profiling', source: 'dataset-input', target: 'data-profiling' },
  { id: 'e-profiling-ai', source: 'data-profiling', target: 'ai-analysis' },
  { id: 'e-ai-transform', source: 'ai-analysis', target: 'transformation' },
  { id: 'e-transform-validation', source: 'transformation', target: 'validation' },
  { id: 'e-validation-export', source: 'validation', target: 'export' },
];
