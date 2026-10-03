import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = 'Synchronizing forest sensor telemetry...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Loader2 className="w-8 h-8 text-forest-700 animate-spin mb-3" />
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
