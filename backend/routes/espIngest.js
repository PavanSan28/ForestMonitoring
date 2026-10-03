// ------------------------------------------------------------------
// POST /api/esp/event — ESP32 Sensor Node Data Ingestion Endpoint
// ------------------------------------------------------------------
// The ESP32 sends a POST request via SIM7600 4G or Wi-Fi with JSON:
// {
//   "deviceId": "NODE-001",
//   "vibration": 780,
//   "audioLevel": 830,
//   "latitude": 18.5204,
//   "longitude": 73.8567,
//   "temperature": 27.4,
//   "battery": 88,
//   "sw420": 1
// }
// ------------------------------------------------------------------

import { Router } from 'express';
import Event from '../models/Event.js';
import Alert from '../models/Alert.js';
import Device from '../models/Device.js';
import SensorReading from '../models/SensorReading.js';

const router = Router();

// Configurable detection thresholds (same as frontend defaults)
const THRESHOLDS = {
  vibrationCritical: 680,
  audioCritical: 720,
  sustainedDurationSec: 8,
  confidenceThreshold: 75,
};

router.post('/event', async (req, res) => {
  try {
    const { deviceId, vibration, audioLevel, latitude, longitude, temperature, battery, sw420 } = req.body;

    if (!deviceId || vibration === undefined || audioLevel === undefined) {
      return res.status(400).json({
        success: false,
        error: 'ESP32 payload requires: deviceId, vibration, audioLevel',
      });
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString();
    const dateStr = now.toISOString().split('T')[0];

    console.log(`📡  ESP32 Ingest [${deviceId}]: vib=${vibration}, audio=${audioLevel}, lat=${latitude}, lng=${longitude}`);

    // 1. Store sensor reading
    if (req.mongoConnected) {
      await SensorReading.create({
        deviceId,
        vibration,
        audio: audioLevel,
        temperature: temperature || null,
        activityIndex: Math.min(100, Math.round((vibration / 10 + audioLevel / 10) / 1.8)),
        events: vibration > THRESHOLDS.vibrationCritical ? 1 : 0,
        time: timeStr,
      });
    }

    // 2. Update device telemetry
    if (req.mongoConnected) {
      await Device.findOneAndUpdate(
        { deviceId },
        {
          vibration,
          audioLevel,
          latitude: latitude || undefined,
          longitude: longitude || undefined,
          temperature: temperature || undefined,
          battery: battery || undefined,
          sw420Triggered: !!sw420,
          deviceStatus: 'Online',
          lastUpdated: timeStr,
        },
        { upsert: false }
      );
    }

    // 3. Evaluate detection logic
    const isSuspicious =
      vibration >= THRESHOLDS.vibrationCritical && audioLevel >= THRESHOLDS.audioCritical;

    if (isSuspicious) {
      const confidence = Math.min(
        99,
        Math.round(
          (Math.min(vibration / THRESHOLDS.vibrationCritical, 1.25) * 42) +
          (Math.min(audioLevel / THRESHOLDS.audioCritical, 1.25) * 42) +
          15
        )
      );

      console.log(`🚨  SUSPICIOUS ACTIVITY from ${deviceId} — confidence ${confidence}%`);

      if (req.mongoConnected) {
        // Create Event
        await Event.create({
          deviceId,
          zone: 'Auto-detected',
          eventType: 'possible_tree_cutting',
          vibration,
          audioLevel,
          latitude,
          longitude,
          confidence,
          status: 'New',
          date: dateStr,
          time: timeStr,
          description: `ESP32 ${deviceId} auto-detection via SIM7600/Wi-Fi ingest.`,
        });

        // Create Alert
        const alertId = `ALT-${Date.now()}`;
        await Alert.create({
          alertId,
          deviceId,
          zone: 'Auto-detected',
          event: 'Possible Tree Cutting Detected',
          eventType: 'possible_tree_cutting',
          severity: 'Critical',
          vibration,
          audio: audioLevel,
          latitude,
          longitude,
          locationText: `${latitude}, ${longitude}`,
          confidence,
          time: timeStr,
          date: dateStr,
          timestamp: now.toISOString(),
          status: 'New',
          notes: `Auto-generated from ESP32 ingest endpoint.`,
        });

        // Update device status to Critical
        await Device.findOneAndUpdate(
          { deviceId },
          {
            eventStatus: 'Critical',
            deviceHealth: 'Critical Alert Triggered',
            confidence,
            buzzerActive: true,
            ledStatus: 'Red Strobe Active',
          }
        );
      }

      return res.status(201).json({
        success: true,
        suspicious: true,
        confidence,
        message: 'Suspicious activity detected and alert created.',
      });
    }

    // Normal reading — no alert
    res.json({
      success: true,
      suspicious: false,
      message: 'Sensor reading stored. No suspicious activity.',
    });
  } catch (err) {
    console.error('ESP32 ingest error:', err.message);
    res.status(500).json({ success: false, error: 'Ingest processing failed' });
  }
});

export default router;
