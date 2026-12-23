import { useState } from 'react';
import { ChevronDown, ChevronUp, Terminal } from 'lucide-react';

export function ExecutionLogDrawer() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="shrink-0 border-t border-[#163F5C] bg-[#061522] text-white">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[#0A2032] cursor-pointer sm:px-5"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <Terminal className="h-3.5 w-3.5 text-[#00A6C7]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide text-[#DCECF2]">
            Execution Logs
          </span>
          <span className="rounded-full border border-[#1E4F70] bg-[#123B56]/70 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#9AC5DA] uppercase">
            Preview
          </span>
        </div>
        {isOpen ? (
          <ChevronDown className="h-4 w-4 text-[#6E97B0]" aria-hidden="true" />
        ) : (
          <ChevronUp className="h-4 w-4 text-[#6E97B0]" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-[#123B56]/80 bg-[#04101A] px-4 py-4 sm:px-5">
          <p className="font-mono text-xs leading-relaxed text-[#7CA4BA]">
            <span className="text-[#00A6C7]">[idle]</span> No workflow runs recorded. Node execution
            logs, step durations, validation reports, and error traces will stream here once the
            ORCA orchestration engine is enabled.
          </p>
        </div>
      )}
    </div>
  );
}
