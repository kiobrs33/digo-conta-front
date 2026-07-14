// src/api/axios.ts
import axios from "axios";
import { store } from "../store/store";
import { logout } from "../modules/auth/store/authSlice";
import { message } from "antd";
import { config } from "../config/env";

export const axiosInstance = axios.create({
  baseURL: config.apiUrl, // Reemplaza con tu API base
  timeout: 10000, // Opcional: tiempo de espera
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptores (opcional)
axiosInstance.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("token");
    const token = store.getState().auth.refreshToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("ERROR axios", error);
    if (error.response?.status === 401) {
      message.error("Sesión expirada. Por favor, inicia sesión de nuevo.");
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);
