import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ErrorMessage from '../components/ErrorMessage';
import { useForestSystem } from '../hooks/useForestSystem';

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { apiError, syncWithBackend, setDataMode } = useForestSystem();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Navigation Sidebar */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenMobileMenu={() => setMobileOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto space-y-6">
          {apiError && (
            <ErrorMessage
              message={apiError}
              onRetry={syncWithBackend}
              onSwitchDemo={() => setDataMode('demo')}
            />
          )}
          <Outlet />
        </main>

        {/* Subtle Footer */}
        <footer className="px-6 py-3 bg-white border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Smart Illegal Tree-Cutting Detection &amp; Forest Monitoring System Using IoT (ESP32 • MPU6050 • SW-420 • INMP441 • NEO-6M • SIM7600)
          </span>
          <span className="font-mono text-[11px] text-forest-800 font-semibold">
            Forest Control Telemetry v2.4 • Real-Time Surveillance
          </span>
        </footer>
      </div>
    </div>
  );
}
