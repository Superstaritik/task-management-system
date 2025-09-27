import axios from 'axios';

const API_BASE = '/api';

export const taskAPI = {
  // Get tasks with pagination and filters
  getTasks: (page = 1, limit = 10, filters = {}) => {
    const params = new URLSearchParams({ page, limit, ...filters });
    return axios.get(`${API_BASE}/tasks?${params}`);
  },

  // Get task by ID
  getTask: (id) => axios.get(`${API_BASE}/tasks/${id}`),

  // Create task
  createTask: (taskData) => axios.post(`${API_BASE}/tasks`, taskData),

  // Update task
  updateTask: (id, taskData) => axios.put(`${API_BASE}/tasks/${id}`, taskData),

  // Delete task
  deleteTask: (id) => axios.delete(`${API_BASE}/tasks/${id}`),

  // Update task status
  updateStatus: (id, status) => axios.patch(`${API_BASE}/tasks/${id}/status`, { status })
};

export const userAPI = {
  // Get all users (admin only)
  getUsers: () => axios.get(`${API_BASE}/users`),

  // Create user (admin only)
  createUser: (userData) => axios.post(`${API_BASE}/users`, userData),

  // Delete user (admin only)
  deleteUser: (id) => axios.delete(`${API_BASE}/users/${id}`)
};