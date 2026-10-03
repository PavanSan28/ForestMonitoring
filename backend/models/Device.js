// MongoDB Schema: Device (ESP32 IoT Sensor Node)
import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true, unique: true, index: true },
    name: String,
    zone: String,
    zoneId: String,
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    gpsStatus: { type: String, default: 'No Fix' },
    networkType: { type: String, default: 'SIM7600 4G LTE' },
    networkStatus: { type: String, default: 'Offline' },
    signalStrength: { type: Number, default: 0 },
    battery: { type: Number, default: 100 },
    solarCharging: { type: Boolean, default: false },
    temperature: Number,
    vibration: { type: Number, default: 0 },
    sw420Triggered: { type: Boolean, default: false },
    audioLevel: { type: Number, default: 0 },
    acousticClass: String,
    eventStatus: { type: String, enum: ['Normal', 'Warning', 'Critical', 'Offline'], default: 'Normal' },
    deviceStatus: { type: String, enum: ['Online', 'Offline', 'Warning', 'Maintenance'], default: 'Offline' },
    deviceHealth: String,
    confidence: { type: Number, default: 0 },
    durationSec: { type: Number, default: 0 },
    firmware: String,
    sdCardStatus: String,
    buzzerActive: { type: Boolean, default: false },
    ledStatus: String,
    lastUpdated: String,
  },
  { timestamps: true }
);

export default mongoose.model('Device', deviceSchema);
