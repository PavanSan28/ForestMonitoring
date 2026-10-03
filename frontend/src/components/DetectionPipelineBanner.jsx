import React from 'react';
import {
  Activity,
  Volume2,
  Clock,
  MapPin,
  Cpu,
  ShieldAlert,
  Server,
  Database,
  BellRing,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DetectionPipelineBanner({ thresholds }) {
  const steps = [
    {
      title: 'Vibration + Audio + Duration + GPS',
      subtitle: `MPU6050/SW-420 (≥${thresholds.vibrationCritical}) + INMP441 (≥${thresholds.audioCritical}) + ≥${thresholds.sustainedDurationSec}s + NEO-6M`,
      icon: Activity,
      tone: 'bg-forest-50 text-forest-800 border-forest-200',
    },
    {
      title: 'ESP32 Detection Logic',
      subtitle: 'Multi-sensor fusion & FFT acoustic filtering',
      icon: Cpu,
      tone: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      title: 'Suspicious Event',
      subtitle: `Confidence ≥ ${thresholds.confidenceThreshold}% trigger`,
      icon: ShieldAlert,
      tone: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      title: 'Node.js Backend & MongoDB',
      subtitle: 'SIM7600 4G / Wi-Fi REST payload stored',
      icon: Database,
      tone: 'bg-slate-100 text-slate-800 border-slate-300',
    },
    {
      title: 'Officer Dashboard Alert',
      subtitle: 'Real-time map pin + acoustic/vibration alarm',
      icon: BellRing,
      tone: 'bg-red-50 text-red-800 border-red-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
            Multi-Sensor Fusion Architecture (Field-Calibrated Thresholds)
          </span>
          <h3 className="text-base font-bold text-slate-900 mt-0.5">
            Illegal Tree-Cutting Detection Pipeline
          </h3>
        </div>
        <Link
          to="/settings"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-50 text-forest-800 border border-forest-200 hover:bg-forest-100 transition-colors self-start"
        >
          <Sliders className="w-3.5 h-3.5" />
          Calibrate Thresholds
        </Link>
      </div>

      {/* Visual Flow Steps */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative flex items-center">
              <div className={`w-full h-full rounded-xl border p-3.5 ${step.tone} flex flex-col justify-between`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-75">
                    Stage 0{idx + 1}
                  </span>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="mt-2">
                  <p className="text-xs font-bold leading-snug">{step.title}</p>
                  <p className="text-[11px] opacity-85 mt-1 leading-relaxed">{step.subtitle}</p>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden md:block w-4 h-4 text-slate-400 -right-2.5 absolute z-10 bg-white rounded-full" />
              )}
            </div>
          );
        })}
      </div>

      {/* Explicit Rule Formula Box */}
      <div className="mt-4 bg-slate-900 text-slate-100 rounded-xl p-3.5 font-mono text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-2">
        <div>
          <span className="text-emerald-400 font-bold">IF</span> (Vibration &gt;{' '}
          <span className="text-amber-300 font-bold">{thresholds.vibrationCritical}</span> [Calibrated]){' '}
          <span className="text-emerald-400 font-bold">AND</span> (AudioActivity &gt;{' '}
          <span className="text-amber-300 font-bold">{thresholds.audioCritical}</span>){' '}
          <span className="text-emerald-400 font-bold">AND</span> (Duration &ge;{' '}
          <span className="text-amber-300 font-bold">{thresholds.sustainedDurationSec}s</span>){' '}
          <span className="text-emerald-400 font-bold">THEN</span> →{' '}
          <span className="text-red-400 font-bold">DISPATCH CRITICAL TREE-CUTTING ALERT + GPS</span>
        </div>
        <span className="text-[11px] text-slate-400 shrink-0">
          *Thresholds are field-configurable per forest terrain & tree species
        </span>
      </div>
    </div>
  );
}
