import React from 'react';

export default function StatusBadge({ status, size = 'sm' }) {
  const normalized = String(status || '').toLowerCase();

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
  let dotColor = 'bg-slate-500';

  if (['normal', 'online', 'resolved', 'healthy', 'locked'].some((k) => normalized.includes(k))) {
    colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    dotColor = 'bg-emerald-500';
  } else if (['warning', 'investigating', 'acknowledged', 'elevated', 'weak'].some((k) => normalized.includes(k))) {
    colorClasses = 'bg-amber-50 text-amber-800 border-amber-200';
    dotColor = 'bg-amber-500';
  } else if (['critical', 'new', 'suspicious', 'possible_tree_cutting', 'cutting'].some((k) => normalized.includes(k))) {
    colorClasses = 'bg-red-50 text-red-800 border-red-200';
    dotColor = 'bg-red-600 animate-pulse';
  } else if (['maintenance', 'gps', 'info', 'cached'].some((k) => normalized.includes(k))) {
    colorClasses = 'bg-blue-50 text-blue-800 border-blue-200';
    dotColor = 'bg-blue-500';
  } else if (['offline', 'disconnected'].some((k) => normalized.includes(k))) {
    colorClasses = 'bg-slate-200 text-slate-700 border-slate-300';
    dotColor = 'bg-slate-500';
  }

  const sizeClasses = size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${colorClasses} ${sizeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      {status}
    </span>
  );
}
