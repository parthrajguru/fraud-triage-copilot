import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const getTransactions = async () => {
  const res = await axios.get(`${API_BASE}/api/transactions`);
  return res.data;
};

export const getExplanation = async (txnId) => {
  const res = await axios.get(`${API_BASE}/api/transactions/${txnId}/explain`);
  return res.data;
};

export const updateStatus = async (txnId, action) => {
  const res = await axios.post(`${API_BASE}/api/transactions/${txnId}/action?action=${action}`);
  return res.data;
};

export const getEvaluation = async (threshold) => {
  const res = await axios.get(`${API_BASE}/api/evaluation?threshold=${threshold}`);
  return res.data;
};