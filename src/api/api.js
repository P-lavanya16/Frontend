import axios from "axios";

// Use deployed URL or fallback to localhost ONLY in development
const API_BASE =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

// API calls
export const checkInStudent = (data) =>
  axios.post(`${API_BASE}/daily-checkin`, data);

export const getRemedialTasks = () =>
  axios.get(`${API_BASE}/tasks`);

export const getFocusModeStatus = () =>
  axios.get(`${API_BASE}/focus-mode`);

export const markTaskComplete = (taskId) =>
  axios.post(`${API_BASE}/tasks/${taskId}/complete`);
