import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForestSystem } from '../hooks/useForestSystem';
import { formatCoordinates } from '../utils/formatters';
import ErrorMessage from '../components/ErrorMessage';
import SensorChart from '../components/SensorChart';
import EventTable from '../components/EventTable';
import StatusBadge from '../components/StatusBadge';
import { ArrowLeft, Battery, Cpu, MapPin, Radio, ShieldAlert, Sun, Thermometer, Volume2, Wifi } from 'lucide-react';

export default function DeviceDetailsPage() {
  const { deviceId } = useParams();
  const navigate = useNavigate();
  const { devices, sensorStream, thresholds, events } = useForestSystem();

  const device = useMemo(
    () => devices.find((d) => (d.deviceId === deviceId || d.id === deviceId) && d.zoneId === 'ZONE-A'),
    [devices, deviceId]
  );

  const deviceEvents = useMemo(() => {
    return events.filter((e) => e.deviceId === deviceId);
  }, [events, deviceId]);

  if (!device) {
    return (
      <div className="py-12">
        <ErrorMessage message="Device not found" onRetry={() => navigate('/devices')} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-2">
        <button
          onClick={() => navigate('/devices')}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-forest-950">Device Inspection: {device.id}</h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{device.name}</h2>
            <p className="text-sm text-slate-500 mt-1">Zone: {device.zone}</p>
          </div>
          <StatusBadge status={device.deviceStatus} size="lg" />
        </div>
        
        <div className="p-6 bg-slate-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">GPS Coordinates</p>
                <p className="text-sm font-mono text-slate-900">{formatCoordinates(device.lat, device.lng)}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Wifi className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Network / Signal</p>
                <p className="text-sm text-slate-900">{device.networkType || 'LoRaWAN'} • {device.signalStrength || '-85 dBm'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Battery className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Battery Level</p>
                <div className="flex items-center space-x-2">
                  <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${device.battery > 20 ? 'bg-emerald-500' : 'bg-red-500'}`} 
                      style={{ width: `${device.battery}%` }}
                    />
                  </div>
                  <p className="text-sm font-mono text-slate-900">{device.battery}%</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Sun className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Solar Charging</p>
                <p className="text-sm text-slate-900">{device.solarCharging ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Thermometer className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Internal Temperature</p>
                <p className="text-sm font-mono text-slate-900">{device.temperature || '24'}°C</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Cpu className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Firmware</p>
                <p className="text-sm text-slate-900">{device.firmwareVersion || 'v2.1.4'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Radio className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">SD Card Storage</p>
                <p className="text-sm text-slate-900">{device.sdCardStatus || 'Healthy (45% used)'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Volume2 className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Actuators</p>
                <p className="text-sm text-slate-900">Buzzer: {device.buzzerActive ? 'ON' : 'OFF'} • LED: {device.ledStatus || 'Standby'}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldAlert className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Device Health</p>
                <p className="text-sm text-slate-900">{device.healthStatus || 'Good'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SensorChart
          title="Vibration Sensor (Accelerometer)"
          subtitle="Real-time mechanical stress monitoring"
          data={sensorStream}
          type="line"
          dataKey="vibration"
          color="#059669"
          thresholdValue={thresholds.vibrationCritical}
          thresholdLabel="Critical Threshold"
          height={300}
        />
        <SensorChart
          title="Audio Sensor (Microphone)"
          subtitle="Real-time acoustic analysis for chainsaw/machinery"
          data={sensorStream}
          type="line"
          dataKey="audio"
          color="#dc2626"
          thresholdValue={thresholds.audioCritical}
          thresholdLabel="Critical Threshold"
          height={300}
        />
      </div>

      <div className="grid grid-cols-1">
        <SensorChart
          title="Aggregated Activity Index"
          subtitle="Combined AI model confidence over time"
          data={sensorStream}
          type="area"
          dataKey="activityIndex"
          color="#8b5cf6"
          height={250}
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Events for {device.name}</h3>
        <EventTable events={deviceEvents} onSelectEvent={(id) => navigate(`/events/${id}`)} />
      </div>
    </div>
  );
}
