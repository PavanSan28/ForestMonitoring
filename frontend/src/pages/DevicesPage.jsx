import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForestSystem } from '../hooks/useForestSystem';
import DeviceCard from '../components/DeviceCard';
import EmptyState from '../components/EmptyState';
import { Activity, AlertTriangle, CheckCircle, Search, WifiOff, Wrench } from 'lucide-react';

export default function DevicesPage() {
  const { devices } = useForestSystem();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const zoneDevices = useMemo(() => devices.filter((device) => device.zoneId === 'ZONE-A'), [devices]);

  const stats = useMemo(() => {
    const counts = { online: 0, offline: 0, warning: 0, maintenance: 0 };
    zoneDevices.forEach((d) => {
      const deviceStatus = (d.deviceStatus || '').toLowerCase();
      if (deviceStatus === 'online') counts.online++;
      else if (deviceStatus === 'offline') counts.offline++;
      else if (deviceStatus === 'warning') counts.warning++;
      else if (deviceStatus === 'maintenance') counts.maintenance++;
    });
    return counts;
  }, [zoneDevices]);

  const filteredDevices = useMemo(() => {
    return zoneDevices.filter((d) => {
      const deviceStatus = (d.deviceStatus || '').toLowerCase();
      const matchesStatus = filterStatus === 'All' || deviceStatus === filterStatus.toLowerCase();
      const matchesSearch = d.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            d.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [zoneDevices, filterStatus, searchQuery]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-forest-950 mb-4">IoT Sensor Network Management</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Online</p>
              <p className="text-2xl font-bold text-forest-900">{stats.online}</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Offline</p>
              <p className="text-2xl font-bold text-forest-900">{stats.offline}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-full text-slate-600">
              <WifiOff className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Warning</p>
              <p className="text-2xl font-bold text-forest-900">{stats.warning}</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-full text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Maintenance</p>
              <p className="text-2xl font-bold text-forest-900">{stats.maintenance}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full text-blue-600">
              <Wrench className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-card">
        <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          {['All', 'Online', 'Offline', 'Warning', 'Maintenance'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? 'bg-forest-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500 sm:text-sm"
            placeholder="Search device ID or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredDevices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onSelectDevice={(selectedDevice) => navigate(`/devices/${selectedDevice.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No devices found"
          description={`No devices match the status "${filterStatus}" or search "${searchQuery}".`}
          actionLabel="Clear Filters"
          onAction={() => {
            setFilterStatus('All');
            setSearchQuery('');
          }}
        />
      )}
    </div>
  );
}
