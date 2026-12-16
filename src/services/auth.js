
import api from "../api/client";

export const register = async (userData) => {
  const response = await api.post("/auth/register/", userData);
  return response.data;
};

export const login = async (username, password) => {
  const response = await api.post("/auth/login/", {
    username,
    password,
  });

  localStorage.setItem("sporthub_access", response.data.access);
  localStorage.setItem("sporthub_refresh", response.data.refresh);

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("sporthub_access");
  localStorage.removeItem("sporthub_refresh");
};

export const getAccessToken = () => {
  return localStorage.getItem("sporthub_access");
};
