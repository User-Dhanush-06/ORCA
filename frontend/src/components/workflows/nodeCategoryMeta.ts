import {
  BarChart3,
  Database,
  FileOutput,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { WorkflowNodeCategory } from '../../types/workflow';

export interface NodeCategoryVisual {
  icon: typeof Database;
  label: string;
  /** Hex accent used on node top stripe and active ports */
  hex: string;
  /** Full static Tailwind class list for dark ocean canvas & palette icon chips */
  darkIconClass: string;
  /** Full static Tailwind class list for light/dark inspector icon chip */
  inspectorIconClass: string;
}

export const nodeCategoryMeta: Record<WorkflowNodeCategory, NodeCategoryVisual> = {
  input: {
    icon: Database,
    label: 'Source',
    hex: '#00A6C7',
    darkIconClass: 'bg-[#00A6C7]/15 border-[#00A6C7]/40 text-[#62DCF2]',
    inspectorIconClass:
      'bg-[#DDF6F7] border-[#B2E6EC] text-[#007F9B] dark:bg-[#00A6C7]/15 dark:border-[#00A6C7]/40 dark:text-[#62DCF2]',
  },
  profiling: {
    icon: BarChart3,
    label: 'Analysis',
    hex: '#14B8A6',
    darkIconClass: 'bg-teal-500/15 border-teal-400/40 text-teal-300',
    inspectorIconClass:
      'bg-teal-50 border-teal-200 text-teal-700 dark:bg-teal-500/15 dark:border-teal-400/40 dark:text-teal-300',
  },
  ai: {
    icon: Sparkles,
    label: 'AI Assist',
    hex: '#818CF8',
    darkIconClass: 'bg-indigo-500/15 border-indigo-400/40 text-indigo-300',
    inspectorIconClass:
      'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-500/15 dark:border-indigo-400/40 dark:text-indigo-300',
  },
  transformation: {
    icon: Wrench,
    label: 'Transform',
    hex: '#F59E0B',
    darkIconClass: 'bg-amber-500/15 border-amber-400/40 text-amber-300',
    inspectorIconClass:
      'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-400/40 dark:text-amber-300',
  },
  validation: {
    icon: ShieldCheck,
    label: 'Quality Gate',
    hex: '#10B981',
    darkIconClass: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300',
    inspectorIconClass:
      'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/40 dark:text-emerald-300',
  },
  export: {
    icon: FileOutput,
    label: 'Destination',
    hex: '#38BDF8',
    darkIconClass: 'bg-sky-500/15 border-sky-400/40 text-sky-300',
    inspectorIconClass:
      'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-500/15 dark:border-sky-400/40 dark:text-sky-300',
  },
};
