import axios from "axios";

const API_BASE = "/api";

export const uploadReceipt = async (file) => {
  const formData = new FormData();
  formData.append("receipt", file);

  const response = await axios.post(`${API_BASE}/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const summarizeText = async (text) => {
  const response = await axios.post(`${API_BASE}/summarize`, { text });
  return response.data;
};
