import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkHealth = () => api.get('/health');

export const getApplicationStats = async () => {
  const { data } = await api.get('/applications/stats');
  return data;
};

export const getApplications = async ({ search = '', status = '' } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status) params.status = status;

  const { data } = await api.get('/applications', { params });
  return data;
};

export const getApplicationById = async (id) => {
  const { data } = await api.get(`/applications/${id}`);
  return data;
};

export const createApplication = async (payload) => {
  const { data } = await api.post('/applications', payload);
  return data;
};

export const updateApplication = async (id, payload) => {
  const { data } = await api.put(`/applications/${id}`, payload);
  return data;
};

export const deleteApplication = async (id) => {
  const { data } = await api.delete(`/applications/${id}`);
  return data;
};

export default api;
