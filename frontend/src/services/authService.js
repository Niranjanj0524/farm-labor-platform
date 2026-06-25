import axios from "axios";

const API = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API,
});

// ================= TOKEN FUNCTIONS =================

export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const removeToken = () => {
  localStorage.removeItem("token");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

// ================= FARMER LOGIN =================

export const farmerLogin = async (data) => {
  const response = await api.post("/farmers/login", data);

  if (response.data.success) {
    saveToken(response.data.token);
  }

  return response.data;
};

// ================= LABOR LOGIN =================

export const laborLogin = async (data) => {
  const response = await api.post("/labor/login", data);

  if (response.data.success) {
    saveToken(response.data.token);
  }

  return response.data;
};

// ================= FARMER DASHBOARD =================

export const getFarmerDashboard = async () => {
  const response = await api.get("/farmers/dashboard", {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  return response.data;
};

// ================= LOGOUT =================

export const logout = () => {
  removeToken();
};