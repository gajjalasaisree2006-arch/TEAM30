import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api'
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile')
};

export const reportService = {
  saveEntry: (data) => apiClient.post('/reports/entries', data),
  getWeeklyEntries: (weekId, branch) => apiClient.get('/reports/weekly', { params: { weekId, branch } }),
  getSection: (weekId, branch, section) => apiClient.get(`/reports/entries/${section}`, { params: { weekId, branch } }),
  getCombinedReport: (weekId) => apiClient.get('/reports/combined', { params: { weekId } }),
  generateBranchPDF: (weekId, branch) => apiClient.get('/reports/pdf', {
    params: { weekId, branch, scope: 'branch' },
    responseType: 'blob'
  }),
  generateCombinedPDF: (weekId) => apiClient.get('/reports/pdf', {
    params: { weekId, scope: 'combined' },
    responseType: 'blob'
  }),
  deleteEntry: (data) => apiClient.delete('/reports/entries', { data })
};

export default apiClient;
