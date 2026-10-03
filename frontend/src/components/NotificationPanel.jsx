import React from 'react';
import { Bell, CheckCheck, ShieldAlert, AlertTriangle, Radio } from 'lucide-react';

export default function NotificationPanel({ notifications = [], onMarkAllRead, onClose, onViewAlerts }) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
      <div className="px-4 py-3 bg-forest-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-wider">Forest Control Notifications</span>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-red-600 text-white rounded-full">
              {unreadCount} New
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="inline-flex items-center gap-1 text-[11px] text-emerald-300 hover:text-white transition-colors"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          Mark read
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">No recent notifications</div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 flex items-start gap-3 transition-colors ${
                item.read ? 'bg-white' : 'bg-emerald-50/50'
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  item.severity === 'Critical'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {item.severity === 'Critical' ? (
                  <ShieldAlert className="w-4 h-4" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.message}</p>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 mt-1 font-mono">
                  <Radio className="w-3 h-3 text-emerald-600" />
                  {item.time}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
        <button
          type="button"
          onClick={onViewAlerts}
          className="w-full py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-100 rounded-lg transition-colors"
        >
          Open Full Alert Command Center →
        </button>
      </div>
    </div>
  );
}
