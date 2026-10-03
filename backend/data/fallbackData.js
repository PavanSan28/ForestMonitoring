// ------------------------------------------------------------------
// In-memory fallback data for when MongoDB is unavailable
// Mirrors the frontend mockData so the dashboard works seamlessly
// ------------------------------------------------------------------

export const fallbackDevices = [
  {
    deviceId: 'NODE-001', name: 'ESP32 Sentinel Alpha-1', zone: 'Forest Zone A', zoneId: 'ZONE-A',
    latitude: 18.5204, longitude: 73.8567, gpsStatus: 'Locked (9 Sats)',
    networkType: 'SIM7600 4G LTE', networkStatus: 'Online (-67 dBm)', signalStrength: 92,
    battery: 88, solarCharging: true, temperature: 27.4,
    vibration: 780, sw420Triggered: true, audioLevel: 830,
    acousticClass: 'Chainsaw / Mechanical Saw', eventStatus: 'Critical',
    deviceStatus: 'Online', deviceHealth: 'Optimal (Alert Active)',
    confidence: 87, durationSec: 14, lastUpdated: '10:05:02 AM',
    firmware: 'v2.4.1-ESP32', sdCardStatus: 'Logging', buzzerActive: true, ledStatus: 'Red Strobe',
  },
  {
    deviceId: 'NODE-002', name: 'ESP32 Sentinel Alpha-2', zone: 'Forest Zone A', zoneId: 'ZONE-A',
    latitude: 18.5248, longitude: 73.8598, gpsStatus: 'Locked (8 Sats)',
    networkType: 'SIM7600 4G LTE', networkStatus: 'Online (-71 dBm)', signalStrength: 85,
    battery: 94, solarCharging: true, temperature: 26.8,
    vibration: 145, sw420Triggered: false, audioLevel: 210,
    acousticClass: 'Ambient Wind & Birdsong', eventStatus: 'Normal',
    deviceStatus: 'Online', deviceHealth: 'Healthy',
    confidence: 12, durationSec: 0, lastUpdated: '10:05:10 AM',
    firmware: 'v2.4.1-ESP32', sdCardStatus: 'Ready', buzzerActive: false, ledStatus: 'Green Heartbeat',
  },
  {
    deviceId: 'NODE-003', name: 'ESP32 Sentinel Bravo-1', zone: 'Forest Zone B', zoneId: 'ZONE-B',
    latitude: 18.4965, longitude: 73.8290, gpsStatus: 'Locked (7 Sats)',
    networkType: 'SIM7600 4G LTE', networkStatus: 'Online (-78 dBm)', signalStrength: 74,
    battery: 76, solarCharging: true, temperature: 28.1,
    vibration: 540, sw420Triggered: true, audioLevel: 615,
    acousticClass: 'Repetitive Impact / Possible Axe', eventStatus: 'Warning',
    deviceStatus: 'Warning', deviceHealth: 'Elevated Vibration',
    confidence: 74, durationSec: 6, lastUpdated: '10:04:48 AM',
    firmware: 'v2.4.1-ESP32', sdCardStatus: 'Logging', buzzerActive: false, ledStatus: 'Amber Pulse',
  },
  {
    deviceId: 'NODE-004', name: 'ESP32 Sentinel Charlie-1', zone: 'Forest Zone C', zoneId: 'ZONE-C',
    latitude: 18.5440, longitude: 73.8220, gpsStatus: 'Locked (10 Sats)',
    networkType: 'ESP32 Mesh / Wi-Fi', networkStatus: 'Online (-62 dBm)', signalStrength: 96,
    battery: 98, solarCharging: true, temperature: 25.5,
    vibration: 110, sw420Triggered: false, audioLevel: 185,
    acousticClass: 'Normal Canopy Background', eventStatus: 'Normal',
    deviceStatus: 'Online', deviceHealth: 'Healthy',
    confidence: 8, durationSec: 0, lastUpdated: '10:05:12 AM',
    firmware: 'v2.4.1-ESP32', sdCardStatus: 'Ready', buzzerActive: false, ledStatus: 'Green Heartbeat',
  },
  {
    deviceId: 'NODE-005', name: 'ESP32 Sentinel Delta-1', zone: 'Forest Zone D', zoneId: 'ZONE-D',
    latitude: 18.4890, longitude: 73.8790, gpsStatus: 'Locked (8 Sats)',
    networkType: 'SIM7600 4G LTE', networkStatus: 'Online (-74 dBm)', signalStrength: 80,
    battery: 82, solarCharging: true, temperature: 27.9,
    vibration: 485, sw420Triggered: true, audioLevel: 560,
    acousticClass: 'Heavy Branch Fall', eventStatus: 'Warning',
    deviceStatus: 'Online', deviceHealth: 'Monitoring Spike',
    confidence: 66, durationSec: 4, lastUpdated: '10:03:55 AM',
    firmware: 'v2.4.0-ESP32', sdCardStatus: 'Ready', buzzerActive: false, ledStatus: 'Amber Pulse',
  },
];

export const fallbackAlerts = [
  {
    alertId: 'ALT-2026-001', deviceId: 'NODE-001', zone: 'Forest Zone A',
    event: 'Possible Tree Cutting Detected', eventType: 'possible_tree_cutting',
    severity: 'Critical', vibration: 780, audio: 830,
    latitude: 18.5204, longitude: 73.8567, locationText: '18.5204, 73.8567',
    confidence: 87, durationSec: 14, time: '10:05:02 AM', date: '2026-09-28',
    timestamp: '2026-09-28T10:05:02Z', status: 'New',
    notes: 'High-frequency chainsaw acoustic signature + sustained trunk vibration.',
  },
  {
    alertId: 'ALT-2026-002', deviceId: 'NODE-003', zone: 'Forest Zone B',
    event: 'Suspicious Axe / Manual Saw Vibration', eventType: 'manual_cutting_vibration',
    severity: 'Warning', vibration: 540, audio: 615,
    latitude: 18.4965, longitude: 73.8290, locationText: '18.4965, 73.8290',
    confidence: 74, durationSec: 6, time: '10:04:48 AM', date: '2026-09-28',
    timestamp: '2026-09-28T10:04:48Z', status: 'Investigating',
    notes: 'Rhythmic impact on MPU6050 Z-axis. Patrol notified.',
  },
];

export const fallbackEvents = [
  {
    deviceId: 'NODE-001', zone: 'Forest Zone A', eventType: 'Possible Tree Cutting',
    vibration: 780, audioLevel: 830, latitude: 18.5204, longitude: 73.8567,
    confidence: 87, durationSec: 14, status: 'New', date: '2026-09-28', time: '10:05:02 AM',
    description: 'Sustained chainsaw harmonic + high trunk vibration.',
  },
  {
    deviceId: 'NODE-003', zone: 'Forest Zone B', eventType: 'Manual Impact / Sawing',
    vibration: 540, audioLevel: 615, latitude: 18.4965, longitude: 73.8290,
    confidence: 74, durationSec: 6, status: 'Investigating', date: '2026-09-28', time: '10:04:48 AM',
    description: 'Medium-high vibration consistent with manual axe activity.',
  },
];

export const fallbackSensorReadings = [
  { deviceId: 'NODE-001', time: '09:50', vibration: 120, audio: 180, temperature: 25.8, activityIndex: 15, events: 0 },
  { deviceId: 'NODE-001', time: '09:52', vibration: 135, audio: 195, temperature: 26.0, activityIndex: 18, events: 0 },
  { deviceId: 'NODE-001', time: '09:54', vibration: 128, audio: 205, temperature: 26.1, activityIndex: 17, events: 0 },
  { deviceId: 'NODE-001', time: '09:56', vibration: 160, audio: 240, temperature: 26.3, activityIndex: 24, events: 0 },
  { deviceId: 'NODE-001', time: '09:58', vibration: 210, audio: 310, temperature: 26.5, activityIndex: 33, events: 0 },
  { deviceId: 'NODE-001', time: '10:00', vibration: 340, audio: 450, temperature: 26.7, activityIndex: 52, events: 1 },
  { deviceId: 'NODE-001', time: '10:01', vibration: 490, audio: 590, temperature: 26.9, activityIndex: 68, events: 1 },
  { deviceId: 'NODE-001', time: '10:02', vibration: 540, audio: 615, temperature: 27.0, activityIndex: 74, events: 2 },
  { deviceId: 'NODE-001', time: '10:03', vibration: 670, audio: 740, temperature: 27.2, activityIndex: 82, events: 2 },
  { deviceId: 'NODE-001', time: '10:04', vibration: 735, audio: 805, temperature: 27.3, activityIndex: 89, events: 3 },
  { deviceId: 'NODE-001', time: '10:05', vibration: 780, audio: 830, temperature: 27.4, activityIndex: 94, events: 3 },
];
