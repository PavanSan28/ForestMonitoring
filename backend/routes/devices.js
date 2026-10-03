// GET /api/devices        — List all IoT sensor nodes
// GET /api/devices/:id    — Get single device by deviceId
import { Router } from 'express';
import Device from '../models/Device.js';
import { fallbackDevices } from '../data/fallbackData.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const devices = req.mongoConnected
      ? await Device.find().sort({ deviceId: 1 }).lean()
      : fallbackDevices;
    res.json({ success: true, data: devices });
  } catch (err) {
    console.error('Devices fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch devices' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    let device;
    if (req.mongoConnected) {
      device = await Device.findOne({ deviceId: req.params.id }).lean();
    } else {
      device = fallbackDevices.find((d) => d.deviceId === req.params.id);
    }

    if (!device) {
      return res.status(404).json({ success: false, error: 'Device not found' });
    }
    res.json({ success: true, data: device });
  } catch (err) {
    console.error('Device fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch device' });
  }
});

export default router;
