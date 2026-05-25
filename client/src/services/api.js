import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const getTasks = async () => {
  const res = await api.get('/tasks');
  return res.data;
};

export const getTask = async (id) => {
  const res = await api.get(`/tasks/${id}`);
  return res.data;
};

export const createTask = async (data) => {
  const res = await api.post('/tasks', data);
  return res.data;
};

export const updateTask = async (id, data) => {
  const res = await api.put(`/tasks/${id}`, data);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
};

export const toggleTask = async (id) => {
  const res = await api.patch(`/tasks/${id}/toggle`);
  return res.data;
};
