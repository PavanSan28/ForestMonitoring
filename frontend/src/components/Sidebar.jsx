import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  ShieldAlert,
  Cpu,
  Activity,
  BarChart3,
  History,
  FileSpreadsheet,
  Settings,
  Trees,
  Radio,
  LogOut,
  X,
} from 'lucide-react';
import { useForestSystem } from '../hooks/useForestSystem';

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { stats, logoutOfficer, dataMode } = useForestSystem();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Live Forest Map', path: '/map', icon: Map },
    { name: 'Alerts', path: '/alerts', icon: ShieldAlert, badge: stats.activeAlerts },
    { name: 'Devices', path: '/devices', icon: Cpu, badge: `${stats.onlineDevices}/${stats.totalDevices}` },
    { name: 'Sensor Monitoring', path: '/sensors', icon: Activity },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Event History', path: '/history', icon: History },
    { name: 'Reports', path: '/reports', icon: FileSpreadsheet },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-forest-950/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col justify-between overflow-hidden bg-forest-950 text-white border-r border-forest-900 transition-transform duration-200 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Brand Header */}
        <div>
          <div className="px-5 py-5 border-b border-forest-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-forest-700 flex items-center justify-center shadow-md border border-emerald-400/30">
                <Trees className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-base tracking-tight text-white">
                    ForestGuard
                  </span>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    IoT
                  </span>
                </div>
                <p className="text-[11px] text-forest-300 leading-tight mt-0.5">
                  Forest Surveillance Control
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-forest-300 hover:text-white hover:bg-forest-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="p-3 space-y-1">
            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-forest-400">
              Command & Telemetry
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                        : 'text-forest-200 hover:bg-forest-900 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full ${
                        item.name === 'Alerts' && stats.activeAlerts > 0
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-forest-800 text-emerald-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Hardware Telemetry & Officer Logout */}
        <div className="p-4 border-t border-forest-800/80 space-y-3">
          <div className="bg-forest-900/90 rounded-xl p-3 border border-forest-800">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-emerald-300 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
                ESP32 Gateway
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-forest-800 text-forest-200">
                {dataMode === 'demo' ? 'DEMO SIM' : 'LIVE API'}
              </span>
            </div>
            <p className="text-[11px] text-forest-300 mt-1.5 leading-relaxed">
              MPU6050 • SW-420 • INMP441 • NEO-6M GPS • SIM7600 4G
            </p>
          </div>

          <button
            type="button"
            onClick={logoutOfficer}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-forest-200 hover:text-white hover:bg-red-600/20 border border-transparent hover:border-red-500/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Lock Officer Console
          </button>
        </div>
      </aside>
    </>
  );
}
