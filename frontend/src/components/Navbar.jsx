import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Trees,
  Radio,
  Zap,
  ShieldCheck,
  Database,
  MapPin,
} from 'lucide-react';
import { useForestSystem } from '../hooks/useForestSystem';
import NotificationPanel from './NotificationPanel';

export default function Navbar({ onOpenMobileMenu }) {
  const navigate = useNavigate();
  const {
    user,
    zones,
    selectedGlobalZone,
    setSelectedGlobalZone,
    globalSearchQuery,
    setGlobalSearchQuery,
    dataMode,
    setDataMode,
    backendConnected,
    notifications,
    markAllNotificationsRead,
    simulateTreeCuttingEvent,
  } = useForestSystem();

  const [showNotif, setShowNotif] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (globalSearchQuery.trim()) {
      navigate('/history');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 lg:px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Hamburger + Logo Title + Active Forest Zone Selector */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Toggle sidebar menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center gap-2 pr-3 border-r border-slate-200">
            <Trees className="w-5 h-5 text-forest-700" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-forest-900">
              Forest Monitoring System
            </span>
          </div>

          {/* Current Forest/Zone Selector */}
          <div className="flex items-center gap-1.5 bg-forest-50 border border-forest-200 rounded-xl px-3 py-1.5">
            <MapPin className="w-3.5 h-3.5 text-forest-700 shrink-0" />
            <select
              aria-label="Select Monitored Forest Zone"
              value={selectedGlobalZone}
              onChange={(e) => setSelectedGlobalZone(e.target.value)}
              className="bg-transparent text-xs font-bold text-forest-900 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Forest Zones (A–E)</option>
              {zones.map((z) => (
                <option key={z.id} value={z.name}>
                  {z.name} — {z.sectorName.split(' ')[0]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Global Search */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-xs">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Search NODE-001, Zone A, chainsaw..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-forest-600 transition-all"
            />
          </div>
        </form>

        {/* Right: Demo/Live Switcher + Simulate Event + Online Indicator + Notifications + Officer Profile */}
        <div className="flex items-center gap-2.5">
          {/* Quick Hardware Trigger Button for Viva / Demonstration */}
          <button
            type="button"
            onClick={() => simulateTreeCuttingEvent('NODE-002')}
            title="Simulate an incoming ESP32 tree-cutting alert packet"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 shadow-sm transition-all cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Simulate Cutting Alert
          </button>

          {/* Demo Mode / Live API Data Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setDataMode('demo')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                dataMode === 'demo'
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Demo Data
            </button>
            <button
              type="button"
              onClick={() => setDataMode('live')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
                dataMode === 'live'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Database className="w-3 h-3" />
              Live API
            </button>
          </div>

          {/* Online System Indicator */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${
              backendConnected
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                backendConnected ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'
              }`}
            />
            <Radio className="w-3.5 h-3.5" />
            <span className="text-[11px]">
              {dataMode === 'demo' ? 'Demo Mode Active' : backendConnected ? 'API Online' : 'Fallback Mode'}
            </span>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotif((prev) => !prev)}
              className="relative p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-forest-50 hover:text-forest-800 border border-slate-200 transition-colors"
              aria-label="Open notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-2 z-50">
                <NotificationPanel
                  notifications={notifications}
                  onMarkAllRead={markAllNotificationsRead}
                  onClose={() => setShowNotif(false)}
                  onViewAlerts={() => {
                    setShowNotif(false);
                    navigate('/alerts');
                  }}
                />
              </div>
            )}
          </div>

          {/* Officer Profile */}
          <div
            onClick={() => navigate('/settings')}
            className="flex items-center gap-2.5 pl-2 border-l border-slate-200 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-forest-800 text-white flex items-center justify-center font-bold text-xs shadow-xs group-hover:bg-forest-700 transition-colors">
              VD
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-900 leading-none flex items-center gap-1">
                {user.name}
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{user.badgeId}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
