// GET /api/dashboard/stats — Aggregate dashboard statistics
import { Router } from 'express';
import Device from '../models/Device.js';
import Event from '../models/Event.js';
import Alert from '../models/Alert.js';
import { fallbackDevices, fallbackAlerts, fallbackEvents } from '../data/fallbackData.js';

const router = Router();

router.get('/stats', async (req, res) => {
  try {
    let devices, alerts, events;

    if (req.mongoConnected) {
      [devices, alerts, events] = await Promise.all([
        Device.find().lean(),
        Alert.find().lean(),
        Event.find().lean(),
      ]);
    } else {
      devices = fallbackDevices;
      alerts = fallbackAlerts;
      events = fallbackEvents;
    }

    const stats = {
      totalZones: 5,
      activeAlerts: alerts.filter((a) => a.status !== 'Resolved').length,
      criticalAlerts: alerts.filter((a) => a.severity === 'Critical' && a.status !== 'Resolved').length,
      onlineDevices: devices.filter((d) => d.deviceStatus === 'Online' || d.deviceStatus === 'Warning').length,
      totalDevices: devices.length,
      detectedEvents: events.length,
      resolvedEvents: events.filter((e) => e.status === 'Resolved').length,
    };

    res.json({ success: true, data: stats });
  } catch (err) {
    console.error('Dashboard stats error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch dashboard stats' });
  }
});

export default router;
