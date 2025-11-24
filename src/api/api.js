import axios from "axios";

const API_BASE = "http://localhost:5000"; // make sure this is correct

export const checkInStudent = (data) => axios.post(`${API_BASE}/daily-checkin`, data);
export const getRemedialTasks = () => axios.get(`${API_BASE}/tasks`);
export const getFocusModeStatus = () => axios.get(`${API_BASE}/focus-mode`);

// Add this for marking task complete
export const markTaskComplete = (taskId) => axios.post(`${API_BASE}/tasks/${taskId}/complete`);
