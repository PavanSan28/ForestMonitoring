import React from 'react';

export default function StatCard({ title, value, description, statusText, statusType = 'normal', icon: Icon }) {
  const toneMap = {
    normal: {
      iconBg: 'bg-forest-50 text-forest-800 border-forest-200',
      badge: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      accentBar: 'bg-forest-700',
    },
    critical: {
      iconBg: 'bg-red-50 text-red-700 border-red-200',
      badge: 'text-red-700 bg-red-50 border-red-200',
      accentBar: 'bg-red-600',
    },
    warning: {
      iconBg: 'bg-amber-50 text-amber-700 border-amber-200',
      badge: 'text-amber-800 bg-amber-50 border-amber-200',
      accentBar: 'bg-amber-500',
    },
    info: {
      iconBg: 'bg-blue-50 text-blue-700 border-blue-200',
      badge: 'text-blue-700 bg-blue-50 border-blue-200',
      accentBar: 'bg-blue-600',
    },
  };

  const theme = toneMap[statusType] || toneMap.normal;

  return (
    <div className="relative bg-white rounded-xl border border-slate-200/90 p-5 shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1 ${theme.accentBar}`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl border ${theme.iconBg}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-500 truncate">{description}</span>
        {statusText && (
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${theme.badge}`}>
            {statusText}
          </span>
        )}
      </div>
    </div>
  );
}
