import React, { useState, useMemo } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import EventTable from '../components/EventTable';
import EmptyState from '../components/EmptyState';
import { exportToCsv } from '../utils/formatters';
import { Download, Filter, RefreshCw } from 'lucide-react';

const EventHistoryPage = () => {
  const { events, devices, zones } = useForestSystem();
  
  const [filters, setFilters] = useState({
    date: '',
    deviceId: '',
    zoneId: '',
    eventType: '',
    status: ''
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      date: '',
      deviceId: '',
      zoneId: '',
      eventType: '',
      status: ''
    });
  };

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (filters.date && !event.timestamp.startsWith(filters.date)) return false;
      if (filters.deviceId && event.deviceId !== filters.deviceId) return false;
      
      if (filters.zoneId) {
        const device = devices.find(d => d.id === event.deviceId);
        if (!device || device.zoneId !== filters.zoneId) return false;
      }
      
      if (filters.eventType && event.type !== filters.eventType) return false;
      if (filters.status && event.status !== filters.status) return false;
      
      return true;
    });
  }, [events, filters, devices]);

  const handleExport = () => {
    const exportData = filteredEvents.map(e => ({
      ID: e.id,
      Time: new Date(e.timestamp).toLocaleString(),
      Device: e.deviceId,
      Type: e.type,
      Vibration: e.readings?.vibration || 'N/A',
      Audio: e.readings?.audio || 'N/A',
      Confidence: e.confidence ? `${e.confidence}%` : 'N/A',
      Status: e.status
    }));
    exportToCsv('forest_events.csv', exportData);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-forest-900">Event History & Forensic Log</h1>
          <p className="text-slate-500 mt-1">Review historical sensor events and detection logs</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="flex items-center gap-2 mb-4 text-forest-800 font-medium">
          <Filter className="w-4 h-4" />
          <h3>Filter Events</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
            <input 
              type="date" 
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              className="w-full text-sm border-slate-200 rounded-lg p-2 bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Device</label>
            <select 
              name="deviceId"
              value={filters.deviceId}
              onChange={handleFilterChange}
              className="w-full text-sm border-slate-200 rounded-lg p-2 bg-slate-50"
            >
              <option value="">All Devices</option>
              {devices.map(d => (
                <option key={d.id} value={d.id}>{d.name || d.id}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Zone</label>
            <select 
              name="zoneId"
              value={filters.zoneId}
              onChange={handleFilterChange}
              className="w-full text-sm border-slate-200 rounded-lg p-2 bg-slate-50"
            >
              <option value="">All Zones</option>
              {zones.map(z => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Event Type</label>
            <select 
              name="eventType"
              value={filters.eventType}
              onChange={handleFilterChange}
              className="w-full text-sm border-slate-200 rounded-lg p-2 bg-slate-50"
            >
              <option value="">All Types</option>
              <option value="Tree Cutting Detected">Tree Cutting</option>
              <option value="Suspicious Activity">Suspicious</option>
              <option value="System Alert">System Alert</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Status</label>
            <div className="flex gap-2">
              <select 
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="w-full text-sm border-slate-200 rounded-lg p-2 bg-slate-50"
              >
                <option value="">All Statuses</option>
                <option value="New">New</option>
                <option value="Investigating">Investigating</option>
                <option value="Resolved">Resolved</option>
                <option value="False Alarm">False Alarm</option>
              </select>
              <button 
                onClick={clearFilters}
                className="p-2 text-slate-400 hover:text-forest-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                title="Clear Filters"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {filteredEvents.length > 0 ? (
          <EventTable events={filteredEvents} onSelectEvent={() => {}} />
        ) : (
          <EmptyState 
            title="No events found" 
            description="Try adjusting your filters to see more results."
            actionLabel="Clear Filters"
            onAction={clearFilters}
          />
        )}
      </div>
    </div>
  );
};

export default EventHistoryPage;
