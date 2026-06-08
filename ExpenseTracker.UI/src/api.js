import axios from "axios";

const API = "http://localhost:5000/api";

export const getCategories = async () => {
  const response = await axios.get(`${API}/categories`);
  return response.data;
};

export const getTransactions = async () => {
  const response = await axios.get(`${API}/transactions`);
  return response.data;
};

export const getDashboard = async () => {
  const response = await axios.get(`${API}/dashboard`);
  return response.data;
};

export const addTransaction = async (data) => {
  const response = await axios.post(`${API}/transactions`, data);
  return response.data;
};

export const deleteTransaction = async (id) => {
  const response = await axios.delete(`${API}/transactions/${id}`);
  return response.data;
};