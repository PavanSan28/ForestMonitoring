// ------------------------------------------------------------------
// Smart Forest Monitoring System — Express.js Backend Server
// ------------------------------------------------------------------
// Serves REST APIs consumed by the React dashboard and ESP32 nodes.
// Connects to MongoDB when available; falls back to in-memory data
// so the dashboard always works during project demonstrations.
// ------------------------------------------------------------------

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';

// Route modules
import dashboardRoutes from './routes/dashboard.js';
import deviceRoutes from './routes/devices.js';
import eventRoutes from './routes/events.js';
import alertRoutes from './routes/alerts.js';
import sensorRoutes from './routes/sensorReadings.js';
import espIngestRoute from './routes/espIngest.js';

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// ── MongoDB Connection (non-blocking) ────────────────────────────
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/forest_monitoring';
let mongoConnected = false;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    mongoConnected = true;
    console.log('✅  MongoDB connected:', MONGO_URI);
  })
  .catch((err) => {
    console.warn('⚠️  MongoDB unavailable — running with in-memory fallback data.');
    console.warn('   (This is fine for demo mode. Install & start MongoDB for persistence.)');
    console.warn('   Error:', err.message);
  });

// Make connection state available to routes
app.use((req, _res, next) => {
  req.mongoConnected = mongoConnected;
  next();
});

// ── API Routes ───────────────────────────────────────────────────
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/sensor-readings', sensorRoutes);

// ESP32 Ingest Endpoint — receives POST from SIM7600 / Wi-Fi
app.use('/api/esp', espIngestRoute);

// ── Health-check ─────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    mongo: mongoConnected ? 'connected' : 'disconnected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// ── 404 fallback ─────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

// ── Global error handler ─────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ── Start Server ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🌲  ForestGuard IoT Forest Monitoring Backend`);
  console.log(`   Server running on http://localhost:${PORT}`);
  console.log(`   Health check:     http://localhost:${PORT}/api/health`);
  console.log(`   ESP32 ingest:     POST http://localhost:${PORT}/api/esp/event\n`);
});
