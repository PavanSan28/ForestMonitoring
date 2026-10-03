// ------------------------------------------------------------------
// Database Seed Script — Populates MongoDB with demo sensor data
// Run: npm run seed  (from the backend directory)
// ------------------------------------------------------------------

import 'dotenv/config';
import mongoose from 'mongoose';
import Device from '../models/Device.js';
import Event from '../models/Event.js';
import Alert from '../models/Alert.js';
import SensorReading from '../models/SensorReading.js';
import { fallbackDevices, fallbackAlerts, fallbackEvents, fallbackSensorReadings } from '../data/fallbackData.js';

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/forest_monitoring';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Promise.all([
      Device.deleteMany({}),
      Event.deleteMany({}),
      Alert.deleteMany({}),
      SensorReading.deleteMany({}),
    ]);
    console.log('Cleared existing collections.');

    // Seed devices
    await Device.insertMany(fallbackDevices);
    console.log(`Seeded ${fallbackDevices.length} devices.`);

    // Seed events
    await Event.insertMany(fallbackEvents);
    console.log(`Seeded ${fallbackEvents.length} events.`);

    // Seed alerts
    await Alert.insertMany(fallbackAlerts);
    console.log(`Seeded ${fallbackAlerts.length} alerts.`);

    // Seed sensor readings
    await SensorReading.insertMany(fallbackSensorReadings);
    console.log(`Seeded ${fallbackSensorReadings.length} sensor readings.`);

    console.log('\n✅  Database seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
}

seed();
