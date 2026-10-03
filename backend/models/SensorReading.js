// MongoDB Schema: SensorReading (time-series telemetry)
import mongoose from 'mongoose';

const sensorReadingSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true, index: true },
    vibration: Number,
    audio: Number,
    temperature: Number,
    activityIndex: Number,
    events: Number,
    time: String,
  },
  { timestamps: true }
);

export default mongoose.model('SensorReading', sensorReadingSchema);
