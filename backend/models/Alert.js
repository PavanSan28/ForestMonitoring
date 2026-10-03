// MongoDB Schema: Alert (Officer-facing alert record)
import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    alertId: { type: String, required: true, unique: true },
    deviceId: { type: String, required: true, index: true },
    zone: String,
    event: String,
    eventType: String,
    severity: { type: String, enum: ['Critical', 'Warning', 'Info'], default: 'Warning' },
    vibration: Number,
    audio: Number,
    latitude: Number,
    longitude: Number,
    locationText: String,
    confidence: Number,
    durationSec: Number,
    time: String,
    date: String,
    timestamp: String,
    status: {
      type: String,
      enum: ['New', 'Acknowledged', 'Investigating', 'Resolved'],
      default: 'New',
    },
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model('Alert', alertSchema);
