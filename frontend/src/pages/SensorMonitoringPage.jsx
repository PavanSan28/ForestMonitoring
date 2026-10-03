import React, { useState } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import StatCard from '../components/StatCard';
import SensorChart from '../components/SensorChart';
import { Activity, Volume2, Thermometer, Battery, Wifi, MapPin } from 'lucide-react';

const SensorMonitoringPage = () => {
  const { devices, sensorStream, thresholds } = useForestSystem();
  const [selectedDeviceId, setSelectedDeviceId] = useState('NODE-001');

  const selectedDevice = devices.find((d) => d.deviceId === selectedDeviceId || d.id === selectedDeviceId) || devices[0];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Real-Time Sensor Telemetry</h1>
        <div className="flex items-center gap-2">
          <label htmlFor="device-select" className="text-sm font-medium text-slate-600">
            Select Device:
          </label>
          <select
            id="device-select"
            value={selectedDeviceId}
            onChange={(e) => setSelectedDeviceId(e.target.value)}
            className="bg-white border border-slate-300 text-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-forest-500 focus:border-forest-500 sm:text-sm"
          >
            {devices.map((device) => (
              <option key={device.id} value={device.id}>
                {device.id} - {device.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedDevice && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title="Current Vibration"
            value={`${(selectedDevice.lastVibration || 0).toFixed(2)} g`}
            statusType={selectedDevice.lastVibration > thresholds.vibrationCritical ? 'danger' : 'success'}
            icon={Activity}
          />
          <StatCard
            title="Audio Level"
            value={`${(selectedDevice.lastAudio || 0).toFixed(1)} dB`}
            statusType={selectedDevice.lastAudio > thresholds.audioCritical ? 'danger' : 'success'}
            icon={Volume2}
          />
          <StatCard
            title="Temperature"
            value={`${selectedDevice.temperature || 25}°C`}
            icon={Thermometer}
            statusType="neutral"
          />
          <StatCard
            title="Battery Level"
            value={`${selectedDevice.battery || 100}%`}
            icon={Battery}
            statusType={selectedDevice.battery < 20 ? 'danger' : 'success'}
          />
          <StatCard
            title="Signal Strength"
            value={`${selectedDevice.signalStrength || 100}%`}
            icon={Wifi}
            statusType={selectedDevice.signalStrength < 40 ? 'warning' : 'success'}
          />
          <StatCard
            title="GPS Status"
            value={selectedDevice.gpsFixed ? 'Fixed' : 'Searching'}
            icon={MapPin}
            statusType={selectedDevice.gpsFixed ? 'success' : 'warning'}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SensorChart
          title="MPU6050 & SW-420 Vibration Stream"
          type="line"
          data={sensorStream}
          dataKey="vibration"
          color="#f59e0b"
          thresholdValue={thresholds.vibrationCritical}
          thresholdLabel="Critical Threshold"
          height={300}
        />
        <SensorChart
          title="INMP441 Digital Audio Stream"
          type="line"
          data={sensorStream}
          dataKey="audio"
          color="#dc2626"
          thresholdValue={thresholds.audioCritical}
          thresholdLabel="Critical Threshold"
          height={300}
        />
        <SensorChart
          title="Composite Sensor Activity Index"
          type="area"
          data={sensorStream}
          dataKey="activityIndex"
          color="#16a34a"
          height={300}
        />
        <SensorChart
          title="Detected Events Timeline"
          type="bar"
          data={sensorStream}
          dataKey="events"
          color="#2563eb"
          height={300}
        />
      </div>
    </div>
  );
};

export default SensorMonitoringPage;
