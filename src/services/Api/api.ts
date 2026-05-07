// src/services/api.ts
import axios from "axios";
import { API_CONFIG } from "../../configs/api";

export const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.error(`${error.response.status}`);
    } else if (error.request) {
      console.error("timeout/server/rede");
    }
    return Promise.reject(error);
  },
);
