import React from 'react';
import { Eye, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';
import EmptyState from './EmptyState';

export default function EventTable({ events = [], onSelectEvent }) {
  if (!events.length) {
    return <EmptyState title="No Events Matching Filters" />;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-4">Date & Time</th>
              <th className="py-3.5 px-4">Device</th>
              <th className="py-3.5 px-4">Forest Zone</th>
              <th className="py-3.5 px-4">Event Type</th>
              <th className="py-3.5 px-4">Vibration</th>
              <th className="py-3.5 px-4">Audio</th>
              <th className="py-3.5 px-4">GPS Coordinates</th>
              <th className="py-3.5 px-4">Confidence</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {events.map((evt) => (
              <tr
                key={evt.id}
                className="hover:bg-forest-50/40 transition-colors"
              >
                <td className="py-3.5 px-4 font-mono whitespace-nowrap">
                  <div className="font-semibold text-slate-800">{evt.date}</div>
                  <div className="text-[11px] text-slate-400">{evt.time}</div>
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-forest-900">
                  {evt.deviceId}
                </td>
                <td className="py-3.5 px-4 font-medium text-slate-700">{evt.zone}</td>
                <td className="py-3.5 px-4 font-semibold text-slate-900">{evt.eventType}</td>
                <td className="py-3.5 px-4 font-mono">
                  <span
                    className={`font-bold ${
                      evt.vibration >= 680
                        ? 'text-red-600'
                        : evt.vibration >= 420
                        ? 'text-amber-600'
                        : 'text-slate-700'
                    }`}
                  >
                    {evt.vibration}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono">
                  <span
                    className={`font-bold ${
                      evt.audioLevel >= 720
                        ? 'text-red-600'
                        : evt.audioLevel >= 520
                        ? 'text-amber-600'
                        : 'text-slate-700'
                    }`}
                  >
                    {evt.audioLevel}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono text-slate-600 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    {Number(evt.latitude).toFixed(4)}, {Number(evt.longitude).toFixed(4)}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono font-bold">
                  <span
                    className={`px-2 py-0.5 rounded-md ${
                      evt.confidence >= 80
                        ? 'bg-red-50 text-red-700'
                        : evt.confidence >= 65
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {evt.confidence}%
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <StatusBadge status={evt.status} size="xs" />
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onSelectEvent && onSelectEvent(evt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-forest-800 hover:text-white transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
