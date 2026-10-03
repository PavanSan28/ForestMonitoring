import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const forestApi = {
  getDashboardStats: async () => {
    const res = await apiClient.get('/dashboard/stats');
    return res.data;
  },
  getDevices: async () => {
    const res = await apiClient.get('/devices');
    return res.data;
  },
  getDeviceById: async (id) => {
    const res = await apiClient.get(`/devices/${id}`);
    return res.data;
  },
  getAlerts: async () => {
    const res = await apiClient.get('/alerts');
    return res.data;
  },
  updateAlertStatus: async (id, status, notes) => {
    const res = await apiClient.put(`/alerts/${id}`, { status, notes });
    return res.data;
  },
  getEvents: async (params = {}) => {
    const res = await apiClient.get('/events', { params });
    return res.data;
  },
  getEventById: async (id) => {
    const res = await apiClient.get(`/events/${id}`);
    return res.data;
  },
  createEvent: async (payload) => {
    const res = await apiClient.post('/events', payload);
    return res.data;
  },
  updateEventStatus: async (id, status) => {
    const res = await apiClient.put(`/events/${id}/status`, { status });
    return res.data;
  },
  getSensorReadings: async (deviceId = 'NODE-001') => {
    const res = await apiClient.get('/sensor-readings', { params: { deviceId } });
    return res.data;
  },
};

export default apiClient;
