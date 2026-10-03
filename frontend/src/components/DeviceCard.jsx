import React from 'react';
import {
  Cpu,
  MapPin,
  Wifi,
  BatteryCharging,
  Activity,
  Volume2,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function DeviceCard({ device, onSelectDevice }) {
  if (!device) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-forest-50 text-forest-800 border border-forest-200">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-mono">{device.deviceId}</h4>
              <p className="text-xs text-slate-500">{device.zone}</p>
            </div>
          </div>
          <StatusBadge status={device.deviceStatus} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[10px] uppercase font-semibold text-slate-400 flex items-center gap-1">
              <Activity className="w-3 h-3 text-amber-600" /> MPU6050 / SW-420
            </span>
            <p className="mt-1 font-mono font-bold text-slate-800">{device.vibration} units</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[10px] uppercase font-semibold text-slate-400 flex items-center gap-1">
              <Volume2 className="w-3 h-3 text-red-600" /> INMP441 Audio
            </span>
            <p className="mt-1 font-mono font-bold text-slate-800">{device.audioLevel} dB-raw</p>
          </div>
        </div>

        <div className="mt-3 space-y-1.5 text-xs text-slate-600">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-blue-600" /> NEO-6M GPS:
            </span>
            <span className="font-mono font-medium text-slate-800">
              {device.latitude.toFixed(4)}, {device.longitude.toFixed(4)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Wifi className="w-3.5 h-3.5 text-blue-600" /> Network:
            </span>
            <span className="font-medium text-slate-800">{device.networkStatus}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" /> Solar Battery:
            </span>
            <span className="font-mono font-bold text-slate-800">
              {device.battery}% {device.solarCharging ? '☀️' : ''}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-mono">
          <Clock className="w-3 h-3" /> {device.lastUpdated}
        </span>
        <button
          type="button"
          onClick={() => onSelectDevice && onSelectDevice(device)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 hover:text-forest-600 transition-colors"
        >
          Inspect Node <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
