// GET  /api/events          — List all events (with optional query filters)
// GET  /api/events/:id      — Get single event
// POST /api/events          — Create a new event (from ESP32 or dashboard)
// PUT  /api/events/:id/status — Update event status
import { Router } from 'express';
import Event from '../models/Event.js';
import { fallbackEvents } from '../data/fallbackData.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    let events;
    if (req.mongoConnected) {
      const filter = {};
      if (req.query.deviceId) filter.deviceId = req.query.deviceId;
      if (req.query.zone) filter.zone = req.query.zone;
      if (req.query.status) filter.status = req.query.status;
      events = await Event.find(filter).sort({ createdAt: -1 }).lean();
    } else {
      events = fallbackEvents;
    }
    res.json({ success: true, data: events });
  } catch (err) {
    console.error('Events fetch error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch events' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    let event;
    if (req.mongoConnected) {
      event = await Event.findById(req.params.id).lean();
    }
    if (!event) {
      return res.status(404).json({ success: false, error: 'Event not found' });
    }
    res.json({ success: true, data: event });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch event' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { deviceId, eventType, vibration, audioLevel, latitude, longitude, confidence, durationSec, status, zone, description } = req.body;
    if (!deviceId || !eventType || vibration === undefined || audioLevel === undefined) {
      return res.status(400).json({ success: false, error: 'Missing required fields: deviceId, eventType, vibration, audioLevel' });
    }

    const now = new Date();
    const eventData = {
      deviceId,
      zone: zone || 'Unknown Zone',
      eventType,
      vibration,
      audioLevel,
      latitude: latitude || 0,
      longitude: longitude || 0,
      confidence: confidence || 0,
      durationSec: durationSec || 0,
      status: status || 'New',
      description: description || '',
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString(),
    };

    if (req.mongoConnected) {
      const saved = await Event.create(eventData);
      return res.status(201).json({ success: true, data: saved });
    }

    // Fallback: just echo it back
    res.status(201).json({ success: true, data: { _id: 'in-memory', ...eventData } });
  } catch (err) {
    console.error('Event create error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to create event' });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    if (req.mongoConnected) {
      const updated = await Event.findByIdAndUpdate(req.params.id, { status }, { new: true }).lean();
      if (!updated) return res.status(404).json({ success: false, error: 'Event not found' });
      return res.json({ success: true, data: updated });
    }

    res.json({ success: true, data: { _id: req.params.id, status } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update event status' });
  }
});

export default router;
