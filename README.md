# 🌲 ForestGuard IoT — Smart Illegal Tree-Cutting Detection & Forest Monitoring System

**Final-Year Engineering Project • React + Node.js + ESP32 + MongoDB**

A professional real-time web dashboard for monitoring forest areas using IoT sensor nodes.
Detects suspicious tree-cutting activity through multi-sensor fusion (vibration + audio + GPS)
and alerts forest officers immediately.

---

## 🔧 Hardware Components (Per Sensor Node)

| Component | Purpose |
|-----------|---------|
| ESP32 | Microcontroller & Wi-Fi |
| MPU6050 | 3-axis accelerometer/vibration |
| SW-420 | Digital vibration trigger |
| INMP441 | Digital I2S microphone |
| NEO-6M | GPS coordinates |
| SIM7600 | 4G LTE communication |
| Buzzer + LED | Local alert indicators |
| Solar + Battery | Power system |

---

## 📁 Project Structure

```
smart-forest-monitoring/
├── frontend/              # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/    # 16 reusable components
│   │   ├── pages/         # 11 page components
│   │   ├── layouts/       # MainLayout wrapper
│   │   ├── hooks/         # ForestSystem context + state
│   │   ├── services/      # Axios API client
│   │   ├── data/          # Mock demo data
│   │   └── utils/         # Formatters & CSV export
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── backend/               # Node.js + Express + MongoDB
    ├── models/            # Mongoose schemas
    ├── routes/            # REST API endpoints
    ├── data/              # In-memory fallback data
    ├── seed/              # Database seeder
    ├── server.js
    └── .env
```

---

## 🚀 Quick Start

### Frontend (React Dashboard)

```bash
cd frontend
npm install
npm run dev
```

Opens at **http://localhost:5173**

### Backend (Express API)

```bash
cd backend
npm install
npm run dev
```

Runs at **http://localhost:5000**

### Seed Database (Optional — requires MongoDB running)

```bash
cd backend
npm run seed
```

---

## 🌐 Dashboard Pages

| # | Page | Route | Description |
|---|------|-------|-------------|
| 1 | Login | `/login` | Officer authentication |
| 2 | Dashboard | `/` | Real-time overview with map, alerts, charts |
| 3 | Live Forest Map | `/map` | Full-screen interactive map with zones |
| 4 | Alerts | `/alerts` | Alert management (acknowledge, resolve) |
| 5 | Devices | `/devices` | IoT node monitoring grid |
| 6 | Device Details | `/devices/:id` | Deep-dive into specific ESP32 node |
| 7 | Sensor Monitoring | `/sensors` | Real-time vibration & audio charts |
| 8 | Analytics | `/analytics` | Event trends & zone comparisons |
| 9 | Event History | `/history` | Searchable forensic log with CSV export |
| 10 | Reports | `/reports` | Summary reports & data export |
| 11 | Settings | `/settings` | Thresholds, profiles, system config |

---

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Dashboard statistics |
| GET | `/api/devices` | List all sensor nodes |
| GET | `/api/devices/:id` | Single device details |
| GET | `/api/events` | List events (with filters) |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id/status` | Update event status |
| GET | `/api/alerts` | List alerts |
| PUT | `/api/alerts/:id` | Update alert status |
| GET | `/api/sensor-readings` | Sensor time-series data |
| POST | `/api/esp/event` | **ESP32 data ingest** |
| GET | `/api/health` | System health check |

---

## 🔄 Demo Mode vs Live Mode

The dashboard has a **toggle** in the top navbar:

- **Demo Data** — Works immediately with realistic mock data. No backend required.
- **Live API** — Connects to Express backend for real-time data from MongoDB and ESP32.

---

## 📡 ESP32 Integration

Send POST to `http://<server>:5000/api/esp/event`:

```json
{
  "deviceId": "NODE-001",
  "vibration": 780,
  "audioLevel": 830,
  "latitude": 18.5204,
  "longitude": 73.8567,
  "temperature": 27.4,
  "battery": 88,
  "sw420": 1
}
```

The backend automatically:
1. Stores the sensor reading
2. Updates device telemetry
3. Evaluates detection logic
4. Creates alert if thresholds exceeded

---

## 📊 Detection Logic

```
IF (Vibration > 680 [Calibrated])
AND (Audio > 720 [Calibrated])
AND (Duration ≥ 8 seconds)
THEN → DISPATCH CRITICAL TREE-CUTTING ALERT + GPS
```

*Thresholds are field-configurable per forest terrain in Settings.*

---

## 🛠️ Tech Stack

**Frontend:** React 18 • Vite 5 • Tailwind CSS 3 • React Router 6 • React Leaflet • Recharts • Lucide React • Axios

**Backend:** Node.js • Express.js • Mongoose • MongoDB • CORS • Morgan

**IoT:** ESP32 • Arduino Framework • SIM7600 4G / Wi-Fi
