import axios from "axios";

const API_BASE = "/api";

export const getSummary = async (text) => {
  const response = await axios.post(`${API_BASE}/summarize`, { text });
  return response.data;
};
