import React from 'react';
import { Trees } from 'lucide-react';

export default function EmptyState({
  title = 'No Matching Forest Records Found',
  description = 'Try adjusting your zone, device, or status filter criteria.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-slate-50/70 rounded-xl border border-dashed border-slate-300">
      <div className="w-12 h-12 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center mb-3">
        <Trees className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-bold text-slate-800">{title}</h4>
      <p className="text-xs text-slate-500 max-w-md mt-1">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-forest-800 text-white hover:bg-forest-700 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
