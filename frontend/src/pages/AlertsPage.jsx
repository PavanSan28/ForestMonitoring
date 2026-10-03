import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Filter, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import { useForestSystem } from '../hooks/useForestSystem';
import AlertCard from '../components/AlertCard';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';

const AlertsPage = () => {
  const { alerts, updateAlertStatus } = useForestSystem();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');

  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const matchStatus = statusFilter === 'All' || alert.status === statusFilter;
      const matchSeverity = severityFilter === 'All' || alert.severity === severityFilter;
      return matchStatus && matchSeverity;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [alerts, statusFilter, severityFilter]);

  const stats = {
    total: alerts.length,
    new: alerts.filter(a => a.status === 'New').length,
    investigating: alerts.filter(a => a.status === 'Investigating').length,
    resolved: alerts.filter(a => a.status === 'Resolved').length
  };

  const handleViewLocation = (deviceId) => {
    navigate('/map', { state: { highlightDevice: deviceId } });
  };

  const statuses = ['All', 'New', 'Acknowledged', 'Investigating', 'Resolved'];
  const severities = ['All', 'Critical', 'Warning'];

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-100 text-rose-600 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Alert Command Center</h1>
            <p className="text-sm text-slate-500">Manage and respond to security events</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-2 flex-wrap">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center min-w-[80px]">
            <span className="text-xs text-slate-500 font-medium">Total</span>
            <span className="text-lg font-bold font-mono text-slate-800">{stats.total}</span>
          </div>
          <div className="bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 shadow-sm flex flex-col items-center min-w-[80px]">
            <span className="text-xs text-rose-600 font-medium">New</span>
            <span className="text-lg font-bold font-mono text-rose-700">{stats.new}</span>
          </div>
          <div className="bg-amber-50 px-4 py-2 rounded-xl border border-amber-100 shadow-sm flex flex-col items-center min-w-[80px]">
            <span className="text-xs text-amber-600 font-medium">Investigating</span>
            <span className="text-lg font-bold font-mono text-amber-700">{stats.investigating}</span>
          </div>
          <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 shadow-sm flex flex-col items-center min-w-[80px]">
            <span className="text-xs text-emerald-600 font-medium">Resolved</span>
            <span className="text-lg font-bold font-mono text-emerald-700">{stats.resolved}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-1">
          <Filter className="w-4 h-4 text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-700">Filters</h3>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status</span>
            <div className="flex flex-wrap gap-2">
              {statuses.map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    statusFilter === status 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Severity</span>
            <div className="flex flex-wrap gap-2">
              {severities.map(severity => (
                <button
                  key={severity}
                  onClick={() => setSeverityFilter(severity)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    severityFilter === severity 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {severity}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onViewLocation={() => handleViewLocation(alert.deviceId)}
              onAcknowledge={() => updateAlertStatus(alert.id, 'Acknowledged')}
              onResolve={() => updateAlertStatus(alert.id, 'Resolved')}
            />
          ))
        ) : (
          <EmptyState
            title="No alerts found"
            description="There are no alerts matching your current filters."
            icon={<CheckCircle className="w-12 h-12 text-emerald-500 mb-4" />}
            actionLabel={statusFilter !== 'All' || severityFilter !== 'All' ? "Clear Filters" : null}
            onAction={() => {
              setStatusFilter('All');
              setSeverityFilter('All');
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
