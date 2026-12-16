
import api from "../api/client";

export const getProducts = async (params = {}) => {
  const response = await api.get("/products/", { params });

  return Array.isArray(response.data)
    ? response.data
    : response.data.results || [];
};

export const getCategories = async () => {
  const response = await api.get("/categories/");

  return Array.isArray(response.data)
    ? response.data
    : response.data.results || [];
};
