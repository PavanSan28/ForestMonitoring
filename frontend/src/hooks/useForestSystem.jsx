import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_DEVICES,
  INITIAL_ALERTS,
  INITIAL_EVENTS,
  INITIAL_SENSOR_STREAM,
  FOREST_ZONES,
  INITIAL_THRESHOLDS,
  ANALYTICS_DATA,
} from '../data/mockData';
import { forestApi } from '../services/api';
import { calculateDetectionConfidence } from '../utils/formatters';

const ForestSystemContext = createContext(null);

export function ForestSystemProvider({ children }) {
  // Authentication state for Forest Officer
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('silvaguard_officer');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'RFO Vikram Deshmukh',
          role: 'Senior Range Forest Officer',
          badgeId: 'MH-FD-4092',
          email: 'officer@forestguard.gov.in',
          division: 'Western Ghats Forest Division — Pune Circle',
          assignedZone: 'All Monitored Zones (A–E)',
        };
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mode: 'demo' (Mock Data + Live Simulation) or 'live' (REST API + Polling)
  const [dataMode, setDataMode] = useState('demo');
  const [backendConnected, setBackendConnected] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Selected Zone filter in Top Bar
  const [selectedGlobalZone, setSelectedGlobalZone] = useState('Forest Zone A');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Core state collections
  const [zones, setZones] = useState(() => FOREST_ZONES.filter((zone) => zone.id === 'ZONE-A'));
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [sensorStream, setSensorStream] = useState(INITIAL_SENSOR_STREAM);
  const [thresholds, setThresholds] = useState(INITIAL_THRESHOLDS);
  const [notifications, setNotifications] = useState([
    {
      id: 'NOTIF-1',
      title: '🚨 Possible Tree Cutting Detected',
      message: 'NODE-001 (Forest Zone A) reported Vibration 780 & Audio 830 (87% confidence).',
      time: '10:05:02 AM',
      severity: 'Critical',
      read: false,
    },
    {
      id: 'NOTIF-2',
      title: '⚠️ Elevated Vibration in Zone B',
      message: 'NODE-003 detected repetitive impact (540 vib / 615 audio). Patrol alerted.',
      time: '10:04:48 AM',
      severity: 'Warning',
      read: false,
    },
    {
      id: 'NOTIF-3',
      title: '📡 Node Telemetry Timeout',
      message: 'NODE-008 (Forest Zone D) missed 4G heartbeat. Switching to SD local log.',
      time: '09:22:11 AM',
      severity: 'Warning',
      read: true,
    },
  ]);

  // Fetch data from Express Backend when in 'live' mode
  const syncWithBackend = useCallback(async () => {
    if (dataMode !== 'live') return;
    try {
      const [devRes, alertRes, eventRes, streamRes] = await Promise.all([
        forestApi.getDevices(),
        forestApi.getAlerts(),
        forestApi.getEvents(),
        forestApi.getSensorReadings('NODE-001'),
      ]);
      if (devRes?.data) setDevices(devRes.data);
      if (alertRes?.data) setAlerts(alertRes.data);
      if (eventRes?.data) setEvents(eventRes.data);
      if (streamRes?.data && streamRes.data.length > 0) setSensorStream(streamRes.data);
      setBackendConnected(true);
      setApiError(null);
    } catch (err) {
      setBackendConnected(false);
      setApiError(
        'Live Backend API unreachable or offline. Displaying cached field telemetry. You can switch to Demo Mode or verify backend server on port 5000.'
      );
    }
  }, [dataMode]);

  // Periodic polling (every 5 seconds)
  useEffect(() => {
    if (dataMode === 'live') {
      setIsLoading(true);
      syncWithBackend().finally(() => setIsLoading(false));
      const interval = setInterval(syncWithBackend, 5000);
      return () => clearInterval(interval);
    } else {
      setApiError(null);
      setBackendConnected(true);
      // Gentle real-time sensor telemetry simulation in Demo Mode every 4 seconds
      const simInterval = setInterval(() => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const shortTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        setDevices((prevDevices) =>
          prevDevices.map((dev) => {
            if (dev.deviceStatus === 'Offline') return dev;
            const jitterVib = Math.round((Math.random() - 0.48) * 18);
            const jitterAud = Math.round((Math.random() - 0.48) * 22);
            const nextVib = Math.max(60, Math.min(980, dev.vibration + jitterVib));
            const nextAud = Math.max(110, Math.min(980, dev.audioLevel + jitterAud));
            return {
              ...dev,
              vibration: dev.id === 'NODE-001' ? Math.max(740, nextVib) : nextVib,
              audioLevel: dev.id === 'NODE-001' ? Math.max(790, nextAud) : nextAud,
              lastUpdated: timeStr,
            };
          })
        );

        setSensorStream((prev) => {
          const last = prev[prev.length - 1] || { vibration: 780, audio: 830, temperature: 27.4, events: 3 };
          const nextVib = Math.max(120, Math.min(960, last.vibration + Math.round((Math.random() - 0.48) * 35)));
          const nextAud = Math.max(180, Math.min(960, last.audio + Math.round((Math.random() - 0.48) * 40)));
          const nextActivity = Math.min(100, Math.round((nextVib / 10 + nextAud / 10) / 1.8));
          const updated = [
            ...prev.slice(-14),
            {
              time: shortTime,
              vibration: nextVib,
              audio: nextAud,
              temperature: Number((27.2 + (Math.random() * 0.4 - 0.2)).toFixed(1)),
              activityIndex: nextActivity,
              events: nextVib > 680 ? 3 : 1,
            },
          ];
          return updated;
        });
      }, 4000);

      return () => clearInterval(simInterval);
    }
  }, [dataMode, syncWithBackend]);

  // Update alert status (Acknowledge, Investigating, Resolved)
  const updateAlertStatus = async (alertId, newStatus, officerNote = '') => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId || a.alertId === alertId
          ? { ...a, status: newStatus, notes: officerNote ? `${a.notes} | Officer: ${officerNote}` : a.notes }
          : a
      )
    );

    // Sync corresponding event and device state if resolved
    const targetAlert = alerts.find((a) => a.id === alertId || a.alertId === alertId);
    if (targetAlert) {
      setEvents((prev) =>
        prev.map((e) => (e.deviceId === targetAlert.deviceId && e.status !== 'Resolved' ? { ...e, status: newStatus } : e))
      );

      if (newStatus === 'Resolved') {
        setDevices((prev) =>
          prev.map((d) =>
            d.deviceId === targetAlert.deviceId
              ? {
                  ...d,
                  eventStatus: 'Normal',
                  deviceStatus: 'Online',
                  vibration: 140,
                  audioLevel: 215,
                  confidence: 14,
                  sw420Triggered: false,
                  buzzerActive: false,
                  ledStatus: 'Green Heartbeat',
                  acousticClass: 'Normal Canopy Background',
                }
              : d
          )
        );
      }
    }

    if (dataMode === 'live') {
      try {
        await forestApi.updateAlertStatus(alertId, newStatus, officerNote);
      } catch {
        // Optimistic UI already updated
      }
    }
  };

  // Trigger simulated ESP32 Tree-Cutting Incident (Great for viva/project demonstration!)
  const simulateTreeCuttingEvent = async (deviceId = 'NODE-002') => {
    const targetDevice = devices.find((d) => d.deviceId === deviceId) || devices[0];
    const now = new Date();
    const timeFormatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateFormatted = now.toISOString().split('T')[0];

    const simVibration = Math.floor(760 + Math.random() * 140);
    const simAudio = Math.floor(810 + Math.random() * 130);
    const simDuration = Math.floor(11 + Math.random() * 8);
    const simConfidence = calculateDetectionConfidence(simVibration, simAudio, simDuration, thresholds);

    const newAlertId = `ALT-2026-${String(alerts.length + 10).padStart(3, '0')}`;
    const newEventId = `EVT-${902 + events.length}`;

    const newAlert = {
      id: newAlertId,
      alertId: newAlertId,
      deviceId: targetDevice.deviceId,
      zone: targetDevice.zone,
      event: 'Possible Tree Cutting Detected',
      eventType: 'possible_tree_cutting',
      severity: 'Critical',
      vibration: simVibration,
      audio: simAudio,
      latitude: targetDevice.latitude,
      longitude: targetDevice.longitude,
      locationText: `${targetDevice.latitude.toFixed(4)}, ${targetDevice.longitude.toFixed(4)}`,
      confidence: simConfidence,
      durationSec: simDuration,
      time: timeFormatted,
      date: dateFormatted,
      timestamp: now.toISOString(),
      status: 'New',
      notes: `Simulated ESP32 Hardware Trigger: MPU6050 (${simVibration}) + SW-420 HIGH + INMP441 Chainsaw FFT (${simAudio}) for ${simDuration}s.`,
    };

    const newEvent = {
      id: newEventId,
      date: dateFormatted,
      time: timeFormatted,
      deviceId: targetDevice.deviceId,
      zone: targetDevice.zone,
      eventType: 'Possible Tree Cutting',
      vibration: simVibration,
      audioLevel: simAudio,
      latitude: targetDevice.latitude,
      longitude: targetDevice.longitude,
      confidence: simConfidence,
      durationSec: simDuration,
      status: 'New',
      description: `ESP32 packet received via SIM7600 4G: Chainsaw harmonic & trunk vibration exceeded calibrated thresholds.`,
    };

    setAlerts((prev) => [newAlert, ...prev]);
    setEvents((prev) => [newEvent, ...prev]);
    setDevices((prev) =>
      prev.map((d) =>
        d.deviceId === targetDevice.deviceId
          ? {
              ...d,
              vibration: simVibration,
              audioLevel: simAudio,
              sw420Triggered: true,
              confidence: simConfidence,
              durationSec: simDuration,
              eventStatus: 'Critical',
              deviceStatus: 'Online',
              deviceHealth: 'Critical Alert Triggered',
              acousticClass: 'Chainsaw / Mechanical Saw Harmonics',
              buzzerActive: true,
              ledStatus: 'Red Strobe Active',
              lastUpdated: timeFormatted,
            }
          : d
      )
    );

    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        title: `🚨 CRITICAL: ${targetDevice.deviceId} Tree Cutting Alert`,
        message: `${targetDevice.zone} — Vib: ${simVibration}, Audio: ${simAudio} (${simConfidence}% confidence)`,
        time: timeFormatted,
        severity: 'Critical',
        read: false,
      },
      ...prev,
    ]);

    if (dataMode === 'live') {
      try {
        await forestApi.createEvent({
          deviceId: targetDevice.deviceId,
          zone: targetDevice.zone,
          eventType: 'possible_tree_cutting',
          vibration: simVibration,
          audioLevel: simAudio,
          latitude: targetDevice.latitude,
          longitude: targetDevice.longitude,
          confidence: simConfidence,
          durationSec: simDuration,
          status: 'New',
        });
      } catch {
        // Handled locally as fallback
      }
    }

    return newAlert;
  };

  const loginOfficer = (email, remember) => {
    const loggedInUser = {
      ...user,
      email: email || user.email,
    };
    setUser(loggedInUser);
    setIsAuthenticated(true);
    if (remember) {
      localStorage.setItem('silvaguard_officer', JSON.stringify(loggedInUser));
    }
  };

  const logoutOfficer = () => {
    setIsAuthenticated(false);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Computed dashboard statistics
  const stats = {
    totalZones: zones.length,
    activeAlerts: alerts.filter((a) => a.status !== 'Resolved').length,
    criticalAlerts: alerts.filter((a) => a.severity === 'Critical' && a.status !== 'Resolved').length,
    onlineDevices: devices.filter((d) => d.deviceStatus === 'Online' || d.deviceStatus === 'Warning').length,
    totalDevices: devices.length,
    detectedEvents: events.length,
    resolvedEvents: events.filter((e) => e.status === 'Resolved').length,
  };

  return (
    <ForestSystemContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        loginOfficer,
        logoutOfficer,
        dataMode,
        setDataMode,
        backendConnected,
        apiError,
        setApiError,
        isLoading,
        selectedGlobalZone,
        setSelectedGlobalZone,
        globalSearchQuery,
        setGlobalSearchQuery,
        zones,
        setZones,
        devices,
        setDevices,
        alerts,
        updateAlertStatus,
        events,
        sensorStream,
        thresholds,
        setThresholds,
        notifications,
        markAllNotificationsRead,
        simulateTreeCuttingEvent,
        syncWithBackend,
        stats,
        analyticsData: ANALYTICS_DATA,
      }}
    >
      {children}
    </ForestSystemContext.Provider>
  );
}

export function useForestSystem() {
  const context = useContext(ForestSystemContext);
  if (!context) {
    throw new Error('useForestSystem must be used within a ForestSystemProvider');
  }
  return context;
}
