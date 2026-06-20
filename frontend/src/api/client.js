import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const getSymptoms = async () => {
  const response = await axios.get(`${API_BASE}/symptoms`);
  return response.data.symptoms;
};

export const predictDisease = async (symptoms) => {
  const response = await axios.post(`${API_BASE}/predict`, { symptoms });
  return response.data;
};
