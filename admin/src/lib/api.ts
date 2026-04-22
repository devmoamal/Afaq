import axios from "axios";
import { useAuthStore } from "@/features/auth/stores/auth.store";

const API_BASE_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/admin/`;

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    // Standardize data unwrapping
    const { data } = response;
    if (data && typeof data === "object" && data.ok === true && "data" in data) {
      return data.data;
    }
    return data;
  },
  (error) => {
    const message = error.response?.data?.message || error.message || "Network error";
    return Promise.reject(new Error(message));
  }
);
