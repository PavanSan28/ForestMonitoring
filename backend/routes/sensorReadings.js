// GET /api/sensor-readings?deviceId=NODE-001 — Time-series sensor data
import { Router } from 'express';
import SensorReading from '../models/SensorReading.js';
import { fallbackSensorReadings } from '../data/fallbackData.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const deviceId = req.query.deviceId || 'NODE-001';
    let readings;

    if (req.mongoConnected) {
      readings = await SensorReading.find({ deviceId })
        .sort({ createdAt: -1 })
        .limit(30)
        .lean();
      readings = readings.reverse(); // chronological order
    } else {
      readings = fallbackSensorReadings.filter((r) => r.deviceId === deviceId);
    }

    res.json({ success: true, data: readings });
  } catch (err) {
    console.error('Sensor readings error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch sensor readings' });
  }
});

export default router;
