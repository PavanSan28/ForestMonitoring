// MongoDB Schema: Event (Tree-Cutting Detection Event)
import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true, index: true },
    zone: String,
    eventType: { type: String, required: true },
    vibration: { type: Number, required: true },
    audioLevel: { type: Number, required: true },
    latitude: Number,
    longitude: Number,
    confidence: { type: Number, default: 0 },
    durationSec: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['New', 'Acknowledged', 'Investigating', 'Resolved'],
      default: 'New',
    },
    description: String,
    date: String,
    time: String,
  },
  { timestamps: true }
);

export default mongoose.model('Event', eventSchema);
