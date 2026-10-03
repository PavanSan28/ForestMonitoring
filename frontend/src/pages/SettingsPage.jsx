import React, { useState } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import StatusBadge from '../components/StatusBadge';
import { Save, User, Bell, Settings, HardDrive, Map, Sliders } from 'lucide-react';

const SettingsPage = () => {
  const { user, dataMode, devices, zones, thresholds, setThresholds } = useForestSystem();
  const [activeTab, setActiveTab] = useState('profile');
  
  const [localThresholds, setLocalThresholds] = useState({ ...thresholds });
  const [saveMessage, setSaveMessage] = useState('');

  const handleThresholdChange = (e) => {
    const { name, value } = e.target;
    setLocalThresholds(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleSaveThresholds = () => {
    if (setThresholds) {
      setThresholds(localThresholds);
      setSaveMessage('Thresholds saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'system', label: 'System', icon: <Settings className="w-4 h-4" /> },
    { id: 'devices', label: 'Devices', icon: <HardDrive className="w-4 h-4" /> },
    { id: 'zones', label: 'Forest Zones', icon: <Map className="w-4 h-4" /> },
    { id: 'thresholds', label: 'Alert Thresholds', icon: <Sliders className="w-4 h-4" /> },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-forest-900">System Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account, preferences, and system configuration</p>
      </div>

      <div className="flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap
              ${activeTab === tab.id 
                ? 'bg-forest-600 text-white shadow-sm' 
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden min-h-[400px]">
        {activeTab === 'profile' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-forest-900 mb-6">User Profile (Read Only)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Full Name</label>
                <input type="text" readOnly value={user?.name || ''} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Role</label>
                <input type="text" readOnly value={user?.role || ''} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Badge ID</label>
                <input type="text" readOnly value={user?.badgeId || ''} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Division</label>
                <input type="text" readOnly value={user?.division || ''} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-500 mb-1">Email</label>
                <input type="text" readOnly value={user?.email || ''} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-forest-900 mb-6">Notification Preferences</h2>
            <div className="space-y-4 max-w-2xl">
              {[
                { id: 'email', label: 'Email Alerts', desc: 'Receive high priority alerts via email' },
                { id: 'sms', label: 'SMS Alerts (SIM7600)', desc: 'Direct text messages for critical events' },
                { id: 'push', label: 'Push Notifications', desc: 'Browser notifications when dashboard is open' },
                { id: 'sound', label: 'Critical Alert Sound', desc: 'Play audible alarm for new critical alerts' },
                { id: 'weekly', label: 'Weekly Report Email', desc: 'Receive automated summary every Monday' }
              ].map(notif => (
                <div key={notif.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                  <div>
                    <h3 className="font-medium text-slate-800">{notif.label}</h3>
                    <p className="text-sm text-slate-500">{notif.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={['email', 'push', 'sound'].includes(notif.id)} />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-forest-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-forest-900 mb-6">System Configuration</h2>
            <div className="space-y-6 max-w-2xl">
              <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-slate-800">Current Data Mode</h3>
                  <p className="text-sm text-slate-500">System is currently operating in this mode</p>
                </div>
                <StatusBadge status={dataMode === 'demo' ? 'demo' : 'live'} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">API Endpoint</label>
                <input type="text" readOnly value={dataMode === 'demo' ? 'mock-api.local' : 'https://api.forest-monitoring.sys/v1'} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 font-mono text-sm" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Telemetry Polling Interval (ms)</label>
                <input type="text" readOnly value="5000" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 font-mono text-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Dashboard Firmware Version</label>
                <input type="text" readOnly value="v2.4.1-stable" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 font-mono text-sm" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'devices' && (
          <div className="p-0">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-bold text-forest-900">Registered Devices</h2>
              <span className="text-sm text-slate-500">{devices.length} Total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Device ID</th>
                    <th className="px-6 py-3 font-medium">Zone</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Battery</th>
                    <th className="px-6 py-3 font-medium">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {devices.map(device => (
                    <tr key={device.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-800">{device.id}</td>
                      <td className="px-6 py-4 text-slate-600">{zones.find(z => z.id === device.zoneId)?.name || device.zoneId}</td>
                      <td className="px-6 py-4"><StatusBadge status={device.status} size="sm" /></td>
                      <td className="px-6 py-4 text-slate-600">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className={`h-full ${device.batteryLevel > 20 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${device.batteryLevel}%` }}></div>
                          </div>
                          <span className="text-xs font-mono">{device.batteryLevel}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">{new Date(device.lastSeen).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'zones' && (
          <div className="p-0">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-bold text-forest-900">Managed Forest Zones</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Zone Name</th>
                    <th className="px-6 py-3 font-medium">Sector</th>
                    <th className="px-6 py-3 font-medium">Area (km²)</th>
                    <th className="px-6 py-3 font-medium">Tree Density</th>
                    <th className="px-6 py-3 font-medium">Risk Level</th>
                    <th className="px-6 py-3 font-medium">Ranger</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {zones.map(zone => (
                    <tr key={zone.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-800">{zone.name}</td>
                      <td className="px-6 py-4 text-slate-600">{zone.sectorName}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono">{zone.areaSqKm}</td>
                      <td className="px-6 py-4 text-slate-600">{zone.treeDensity}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium
                          ${zone.riskLevel === 'High' ? 'bg-red-100 text-red-700' : 
                            zone.riskLevel === 'Moderate' ? 'bg-amber-100 text-amber-700' : 
                            'bg-green-100 text-green-700'}`}
                        >
                          {zone.riskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{zone.rangerInCharge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'thresholds' && (
          <div className="p-6">
            <h2 className="text-lg font-bold text-forest-900 mb-6">Algorithm Detection Thresholds</h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
              <h3 className="font-bold text-blue-800 mb-2 text-sm">Detection Pipeline Formula</h3>
              <p className="text-blue-700 text-sm font-mono whitespace-pre-wrap">
                if (vibration {'>'} vibrationCritical || audio {'>'} audioCritical) {'=>'} Critical Alert{'\n'}
                if (vibration {'>'} vibrationWarning || audio {'>'} audioWarning) && duration {'>'} sustainedDurationSec {'=>'} Warning Alert
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 max-w-3xl mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Vibration Warning (Hz)</label>
                <input type="number" name="vibrationWarning" value={localThresholds.vibrationWarning || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Triggers preliminary warning</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Vibration Critical (Hz)</label>
                <input type="number" name="vibrationCritical" value={localThresholds.vibrationCritical || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Triggers immediate critical alert</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Audio Warning (dB)</label>
                <input type="number" name="audioWarning" value={localThresholds.audioWarning || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Noise level for chainsaw/machinery warning</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Audio Critical (dB)</label>
                <input type="number" name="audioCritical" value={localThresholds.audioCritical || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Extreme noise level</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sustained Duration (Seconds)</label>
                <input type="number" name="sustainedDurationSec" value={localThresholds.sustainedDurationSec || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Time warning thresholds must be exceeded to confirm event</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Confidence Minimum (%)</label>
                <input type="number" name="confidenceThreshold" value={localThresholds.confidenceThreshold || 0} onChange={handleThresholdChange} className="w-full border border-slate-300 rounded-lg p-2.5" />
                <p className="text-xs text-slate-500 mt-1">Minimum confidence to auto-generate alert</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
              <button 
                onClick={handleSaveThresholds}
                className="flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Thresholds
              </button>
              {saveMessage && (
                <span className="text-green-600 font-medium text-sm flex items-center gap-1">
                  {saveMessage}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;
