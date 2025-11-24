import axios from "axios";

const API_BASE = "https://your-backend-api.com";

export const checkInStudent = (data) => axios.post(`${API_BASE}/checkin`, data);

export const getRemedialTasks = () => axios.get(`${API_BASE}/tasks`);

export const getFocusModeStatus = () => axios.get(`${API_BASE}/focus-mode`);
