import React, { useState, useMemo } from 'react';
import { Search, Map as MapIcon, Filter, Info, Activity, Radio, AlertTriangle, MapPin } from 'lucide-react';
import { useForestSystem } from '../hooks/useForestSystem';
import ForestMap from '../components/ForestMap';

const LiveMapPage = () => {
  const { devices, zones, stats } = useForestSystem();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showZones, setShowZones] = useState(true);

  const filteredDevices = useMemo(() => {
    return devices.filter(device => {
      const matchSearch = device.deviceId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchZone = selectedZone === 'All' || device.zone === selectedZone;
      
      let matchStatus = true;
      if (selectedStatus !== 'All') {
        const status = device.lastStatus || 'Normal';
        matchStatus = status.toLowerCase() === selectedStatus.toLowerCase();
      }
      
      return matchSearch && matchZone && matchStatus;
    });
  }, [devices, searchQuery, selectedZone, selectedStatus]);

  const activeAlertsCount = devices.filter(d => d.lastStatus === 'Warning' || d.lastStatus === 'Critical').length;
  const onlineCount = devices.filter(d => d.batteryLevel > 0).length;

  return (
    <div className="h-full flex flex-col p-4">
      {/* Header Controls */}
      <div className="mb-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <MapIcon className="text-forest-600 w-6 h-6" />
          <h1 className="text-lg font-bold text-slate-800">Live Forest Surveillance Map</h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search devices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent w-full md:w-48"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            >
              <option value="All">All Zones</option>
              {zones.map(z => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))}
            </select>
            
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            >
              <option value="All">All Status</option>
              <option value="Normal">Normal</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
        <ForestMap 
          devices={filteredDevices} 
          zones={zones} 
          heightClass="h-[calc(100vh-220px)]"
          showZones={showZones}
          onAcknowledgeDeviceAlert={() => {}}
        />

        {/* Floating Info Panel */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur border border-slate-200 shadow-lg rounded-xl p-4 w-64 z-10 pointer-events-auto">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
            <Info className="w-4 h-4 text-forest-600" />
            <h3 className="font-semibold text-sm text-slate-800">Quick Stats</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <Radio className="w-4 h-4" />
                <span className="text-xs">Total Nodes</span>
              </div>
              <span className="text-sm font-mono font-bold">{devices.length}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <Activity className="w-4 h-4 text-emerald-500" />
                <span className="text-xs">Online</span>
              </div>
              <span className="text-sm font-mono font-bold text-emerald-600">{onlineCount}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-xs">Active Alerts</span>
              </div>
              <span className="text-sm font-mono font-bold text-amber-600">{activeAlertsCount}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-4 h-4 text-forest-500" />
                <span className="text-xs">Zones Monitored</span>
              </div>
              <span className="text-sm font-mono font-bold">{zones.length}</span>
            </div>
          </div>
          
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Show Zones</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={showZones} onChange={() => setShowZones(!showZones)} />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-forest-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMapPage;
