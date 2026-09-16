"use client";

import Icon from "@/components/common/icon";

interface TranslatorActionBarProps {
  onUndo: () => void;
  onRedo: () => void;
  onCopy: () => void;
  canUndo: boolean;
  canRedo: boolean;
  canCopy: boolean;
}

export function TranslatorActionBar({
  onUndo,
  onRedo,
  onCopy,
  canUndo,
  canRedo,
  canCopy,
}: TranslatorActionBarProps) {
  return (
    <div className="flex items-center justify-between rounded-b-2xl! border-t border-slate-100 bg-white p-4 sm:px-6">
      {/* Undo / Redo */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
          aria-label="Undo"
          title="Undo (Ctrl+Z)"
        >
          <Icon name="lucide:undo" className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
          aria-label="Redo"
          title="Redo (Ctrl+Y)"
        >
          <Icon name="lucide:redo" className="h-4 w-4" />
        </button>
      </div>

      {/* Copy */}
      <button
        type="button"
        onClick={onCopy}
        disabled={!canCopy}
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30"
        title="Copy translation"
        aria-label="Copy translation"
      >
        <Icon name="lucide:copy" className="h-4 w-4" />
      </button>
    </div>
  );
}
