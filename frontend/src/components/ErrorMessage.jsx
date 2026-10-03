import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry, onSwitchDemo }) {
  if (!message) return null;

  return (
    <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
            Telemetry Communication Notice
          </p>
          <p className="text-xs text-amber-800 mt-0.5">{message}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry API
          </button>
        )}
        {onSwitchDemo && (
          <button
            type="button"
            onClick={onSwitchDemo}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-800 text-white hover:bg-forest-700 transition-colors"
          >
            Use Demo Mode
          </button>
        )}
      </div>
    </div>
  );
}
