import axios from 'axios';

// Use /api prefix for all requests - nginx will proxy to backend
const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

let authToken = null;
let authRole = null;
let logoutCallback = null;

export const setAuth = (token, role, onLogout) => {
  authToken = token;
  authRole = role;
  logoutCallback = onLogout;
};

export const getAuth = () => ({ token: authToken, role: authRole });

export const clearAuth = () => {
  authToken = null;
  authRole = null;
  logoutCallback = null;
};

// Request interceptor - attach JWT
api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

// Response interceptor - handle 401 unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && logoutCallback) {
      clearAuth();
      logoutCallback();
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateMe: (data) => api.put('/auth/me', data),
  changePassword: (data) => api.put('/auth/change-password', data)
};

export const scansApi = {
  create: (data) => (data instanceof FormData ? api.post('/scans', data, { headers: { 'Content-Type': 'multipart/form-data' } }) : api.post('/scans', data)),
  list: (params) => api.get('/scans', { params }),
  get: (id) => api.get('/scans/' + id),
  getReport: (id) => api.get('/scans/' + id + '/report'),
  delete: (id) => api.delete('/scans/' + id),
  compare: (id1, id2) => api.get('/scans/compare', { params: { scan1: id1, scan2: id2 } })
};

export const templatesApi = {
  list: () => api.get('/templates'),
  create: (data) => api.post('/templates', data),
  get: (id) => api.get('/templates/' + id),
  update: (id, data) => api.put('/templates/' + id, data),
  delete: (id) => api.delete('/templates/' + id),
  run: (id) => api.post('/templates/' + id + '/run')
};

export const scheduledApi = {
  list: () => api.get('/scheduled'),
  create: (data) => api.post('/scheduled', data),
  get: (id) => api.get('/scheduled/' + id),
  update: (id, data) => api.put('/scheduled/' + id, data),
  delete: (id) => api.delete('/scheduled/' + id),
  runNow: (id) => api.post('/scheduled/' + id + '/run')
};

export const notificationsApi = {
  list: () => api.get('/notifications'),
  markRead: (id) => api.put('/notifications/' + id + '/read'),
  markAllRead: () => api.put('/notifications/read-all'),
  delete: (id) => api.delete('/notifications/' + id),
  settings: () => api.get('/notifications/settings'),
  updateSettings: (data) => api.put('/notifications/settings', data)
};

export const adminApi = {
  getUsers: (params) => api.get('/admin/users', { params }),
  getUser: (id) => api.get('/admin/users/' + id),
  resetPassword: (id, data) => api.put('/admin/users/' + id + '/reset-password', data),
  updateUserStatus: (id, data) => api.put('/admin/users/' + id + '/status', data),
  deleteUser: (id) => api.delete('/admin/users/' + id),
  getPending: () => api.get('/admin/pending'),
  approvePending: (id) => api.post('/admin/pending/' + id + '/approve'),
  rejectPending: (id, data) => api.post('/admin/pending/' + id + '/reject', data),
  getSystemHealth: () => api.get('/admin/system/health'),
  updateToolSettings: (settings) => api.put('/admin/tools/settings', settings),
  getProfile: () => api.get('/admin/profile'),
  updateProfile: (data) => api.put('/admin/profile', data),
  exportPdf: (type, params) => api.get('/admin/export/pdf', { params, responseType: 'blob' }),
  getStats: () => api.get('/admin/stats')
};

export const publicApi = {
  getPlatformStats: () => api.get('/public/stats')
};

export default api;