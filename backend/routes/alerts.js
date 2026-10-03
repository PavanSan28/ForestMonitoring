// GET /api/alerts       — List all alerts
// PUT /api/alerts/:id   — Update alert status & notes
import { Router } from 'express';
import Alert from '../models/Alert.js';
import { fallbackAlerts } from '../data/fallbackData.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const alerts = req.mongoConnected
      ? await Alert.find().sort({ createdAt: -1 }).lean()
      : fallbackAlerts;
    res.json({ success: true, data: alerts });
  } catch (err) {
    console.error('Alerts fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch alerts' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    if (req.mongoConnected) {
      const updateFields = { status };
      if (notes) updateFields.notes = notes;
      const updated = await Alert.findOneAndUpdate(
        { alertId: req.params.id },
        updateFields,
        { new: true }
      ).lean();
      if (!updated) return res.status(404).json({ success: false, error: 'Alert not found' });
      return res.json({ success: true, data: updated });
    }

    res.json({ success: true, data: { alertId: req.params.id, status } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update alert' });
  }
});

export default router;
