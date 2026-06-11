import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

/*
=========================
CATEGORIES
=========================
*/
export const getCategories = async () => {
  const response = await axios.get(
    `${API}/categories`
  );

  return response.data;
};

/*
=========================
TRANSACTIONS
=========================
*/
export const getTransactions = async (
  userId
) => {
  const response = await axios.get(
    `${API}/transactions/${userId}`
  );

  return response.data;
};

/*
=========================
DASHBOARD
=========================
*/
export const getDashboard = async (
  userId
) => {
  const response = await axios.get(
    `${API}/dashboard/${userId}`
  );

  return response.data;
};

/*
=========================
ADD TRANSACTION
=========================
*/
export const addTransaction = async (
  data
) => {
  const response = await axios.post(
    `${API}/transactions`,
    data
  );

  return response.data;
};

/*
=========================
DELETE TRANSACTION
=========================
*/
export const deleteTransaction = async (
  id
) => {
  const response = await axios.delete(
    `${API}/transactions/${id}`
  );

  return response.data;
};

/*
=========================
REGISTER
=========================
*/
export const register = async (
  data
) => {
  const response = await axios.post(
    `${API}/register`,
    data
  );

  return response.data;
};

/*
=========================
LOGIN
=========================
*/
export const login = async (
  data
) => {
  const response = await axios.post(
    `${API}/login`,
    data
  );

  return response.data;
};