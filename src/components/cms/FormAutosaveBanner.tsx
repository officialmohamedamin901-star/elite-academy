import React from 'react';
import { History, RotateCcw, Trash2, CheckCircle2, CloudSave } from 'lucide-react';

interface FormAutosaveBannerProps {
  hasDraft: boolean;
  draftTimestamp: string | null;
  lastSavedTime: string | null;
  onRestore: () => void;
  onDiscard: () => void;
  className?: string;
}

export const FormAutosaveBanner: React.FC<FormAutosaveBannerProps> = ({
  hasDraft,
  draftTimestamp,
  lastSavedTime,
  onRestore,
  onDiscard,
  className = '',
}) => {
  if (!hasDraft && !lastSavedTime) return null;

  return (
    <div className={`space-y-2 mb-4 ${className}`}>
      {/* Restore Draft Alert Banner */}
      {hasDraft && (
        <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 text-amber-900 dark:text-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-sm animate-fadeIn">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
              <History className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold">Interrupted session recovered!</p>
              <p className="text-[11px] opacity-80">
                Found an autosaved draft from {draftTimestamp || 'a previous session'}.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              onClick={onRestore}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold flex items-center space-x-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Draft</span>
            </button>
            <button
              type="button"
              onClick={onDiscard}
              className="px-2.5 py-1.5 rounded-xl bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 text-amber-900 dark:text-amber-200 font-medium flex items-center space-x-1 transition-colors cursor-pointer"
              title="Discard draft"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Discard</span>
            </button>
          </div>
        </div>
      )}

      {/* Subtle Autosave Indicator */}
      {lastSavedTime && !hasDraft && (
        <div className="flex items-center justify-end text-[11px] text-emerald-600 dark:text-emerald-400 font-medium space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Form autosaved at {lastSavedTime}</span>
        </div>
      )}
    </div>
  );
};
