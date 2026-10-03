import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, ShieldAlert, Cpu, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useForestSystem } from '../hooks/useForestSystem';
import StatusBadge from '../components/StatusBadge';
import StatCard from '../components/StatCard';
import AlertCard from '../components/AlertCard';
import DetectionPipelineBanner from '../components/DetectionPipelineBanner';
import ForestMap from '../components/ForestMap';
import SensorChart from '../components/SensorChart';

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    dataMode,
    stats,
    alerts,
    devices,
    zones,
    sensorStream,
    thresholds,
    simulateTreeCuttingEvent,
    updateAlertStatus,
  } = useForestSystem();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeAlertsList = alerts.filter(a => a.status !== 'Resolved').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-forest-900">Forest Command Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            {currentTime.toLocaleString()} <span className="mx-2">|</span> Mode:{' '}
            <StatusBadge status={dataMode === 'simulated' ? 'simulated' : 'live'} size="sm" /> 
            <span className="ml-2 capitalize">{dataMode}</span>
          </p>
        </div>
        <button
          onClick={() => simulateTreeCuttingEvent()}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors"
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Simulate Tree-Cutting Alert
        </button>
      </div>

      {/* 2. TOP STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Monitored Zones"
          value={stats?.totalZones || 0}
          icon={MapPin}
          statusType="info"
        />
        <StatCard
          title="Active Alerts"
          value={stats?.activeAlerts || 0}
          icon={ShieldAlert}
          statusType={(stats?.criticalAlerts || 0) > 0 ? 'critical' : 'warning'}
        />
        <StatCard
          title="Online Devices"
          value={`${stats?.onlineDevices || 0}/${stats?.totalDevices || 0}`}
          icon={Cpu}
          statusType="normal"
        />
        <StatCard
          title="Detected Events"
          value={stats?.detectedEvents || 0}
          icon={Activity}
          statusType="warning"
        />
        <StatCard
          title="Resolved Events"
          value={stats?.resolvedEvents || 0}
          icon={CheckCircle2}
          statusType="normal"
        />
      </div>

      {/* 3. LIVE FOREST MAP */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-forest-50/50">
          <h2 className="text-lg font-bold text-forest-900 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-forest-600" />
            Live Forest Map
          </h2>
          <button onClick={() => navigate('/map')} className="text-sm text-forest-600 hover:text-forest-800 font-medium">
            View Full Map &rarr;
          </button>
        </div>
        <div className="p-1">
          <ForestMap
            devices={devices}
            zones={zones}
            center={[18.5180, 73.8540]}
            zoom={12}
            heightClass="h-[440px]"
            showZones={true}
          />
        </div>
      </div>

      {/* 4. DETECTION PIPELINE */}
      <DetectionPipelineBanner thresholds={thresholds} />

      {/* 5. ACTIVE ALERTS SECTION */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-lg font-bold text-forest-900">Active Forest Alerts</h2>
          <Link to="/alerts" className="text-sm text-forest-600 hover:text-forest-800 font-medium">
            View All Alerts &rarr;
          </Link>
        </div>
        
        {activeAlertsList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeAlertsList.map(alert => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onViewLocation={() => navigate('/map')}
                onAcknowledge={() => updateAlertStatus(alert.id, 'Acknowledged')}
                onResolve={() => updateAlertStatus(alert.id, 'Resolved')}
                compact={true}
              />
            ))}
          </div>
        ) : (
          <div className="bg-forest-50 border border-forest-100 rounded-xl p-6 text-center text-forest-700 shadow-sm">
            No active alerts at this time. Forest is secure.
          </div>
        )}
      </div>

      {/* 6. RECENT SENSOR TELEMETRY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card border border-slate-200 p-4">
          <SensorChart
            title="Vibration Telemetry"
            subtitle="Real-time canopy movement"
            data={sensorStream}
            type="line"
            dataKey="vibration"
            color="#059669"
            thresholdValue={thresholds.vibrationCritical}
            thresholdLabel="Critical Threshold"
            height={300}
          />
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-200 p-4">
          <SensorChart
            title="Audio Telemetry"
            subtitle="Acoustic anomaly detection"
            data={sensorStream}
            type="line"
            dataKey="audio"
            color="#dc2626"
            thresholdValue={thresholds.audioCritical}
            thresholdLabel="Critical Threshold"
            height={300}
          />
        </div>
      </div>
    </div>
  );
}
