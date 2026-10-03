import React from 'react';
import {
  ShieldAlert,
  MapPin,
  CheckCircle2,
  Eye,
  Volume2,
  Activity,
  Clock,
  Gauge,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function AlertCard({
  alert,
  onViewLocation,
  onAcknowledge,
  onResolve,
  compact = false,
}) {
  if (!alert) return null;

  const isCritical = alert.severity === 'Critical' || alert.vibration >= 680;
  const isResolved = alert.status === 'Resolved';

  return (
    <div
      className={`rounded-2xl border p-5 transition-all shadow-card ${
        isResolved
          ? 'bg-white border-slate-200'
          : isCritical
          ? 'bg-gradient-to-br from-red-50/90 via-white to-red-50/40 border-red-300 ring-1 ring-red-200'
          : 'bg-gradient-to-br from-amber-50/80 via-white to-amber-50/30 border-amber-300'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2.5 rounded-xl ${
              isResolved
                ? 'bg-emerald-100 text-emerald-700'
                : isCritical
                ? 'bg-red-600 text-white animate-pulse'
                : 'bg-amber-500 text-white'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  isResolved ? 'text-emerald-800' : isCritical ? 'text-red-700' : 'text-amber-800'
                }`}
              >
                {isCritical && !isResolved ? '🚨 POSSIBLE TREE CUTTING DETECTED' : alert.event}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">
              Alert ID: {alert.alertId || alert.id} • {alert.zone}
            </p>
          </div>
        </div>
        <StatusBadge status={alert.status} />
      </div>

      {/* Telemetry Grid */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-white/90 rounded-xl p-2.5 border border-slate-200/80">
          <span className="text-[10px] font-semibold uppercase text-slate-400 block">Device</span>
          <span className="text-sm font-bold text-slate-900 font-mono">{alert.deviceId}</span>
        </div>
        <div className="bg-white/90 rounded-xl p-2.5 border border-slate-200/80">
          <span className="text-[10px] font-semibold uppercase text-slate-400 flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-600" /> Vibration
          </span>
          <span className="text-sm font-extrabold text-slate-900 font-mono">{alert.vibration}</span>
        </div>
        <div className="bg-white/90 rounded-xl p-2.5 border border-slate-200/80">
          <span className="text-[10px] font-semibold uppercase text-slate-400 flex items-center gap-1">
            <Volume2 className="w-3 h-3 text-red-600" /> Audio
          </span>
          <span className="text-sm font-extrabold text-slate-900 font-mono">{alert.audio}</span>
        </div>
        <div className="bg-white/90 rounded-xl p-2.5 border border-slate-200/80">
          <span className="text-[10px] font-semibold uppercase text-slate-400 flex items-center gap-1">
            <Gauge className="w-3 h-3 text-forest-700" /> Confidence
          </span>
          <span
            className={`text-sm font-extrabold font-mono ${
              alert.confidence >= 80 ? 'text-red-600' : 'text-amber-700'
            }`}
          >
            {alert.confidence}%
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50/90 px-3 py-2 rounded-xl border border-slate-200/60">
        <span className="inline-flex items-center gap-1.5 font-mono">
          <MapPin className="w-3.5 h-3.5 text-blue-600" />
          Location: {alert.locationText || `${alert.latitude}, ${alert.longitude}`}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-slate-500">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          Time: {alert.time}
        </span>
      </div>

      {!compact && alert.notes && (
        <p className="mt-2.5 text-xs text-slate-600 italic leading-relaxed">{alert.notes}</p>
      )}

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/70">
        <button
          type="button"
          onClick={() => onViewLocation && onViewLocation(alert)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Eye className="w-3.5 h-3.5" />
          View Location
        </button>

        {alert.status === 'New' && (
          <button
            type="button"
            onClick={() => onAcknowledge && onAcknowledge(alert.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-colors shadow-sm"
          >
            Acknowledge
          </button>
        )}

        {alert.status !== 'Resolved' && (
          <button
            type="button"
            onClick={() => onResolve && onResolve(alert.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-800 text-white hover:bg-forest-700 transition-colors shadow-sm ml-auto"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Mark Resolved
          </button>
        )}
      </div>
    </div>
  );
}
