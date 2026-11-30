import axios from "axios";

/** axios 实例配置 */
const config = {
  baseURL: import.meta.env.API_BASE_URL ?? "/api",
  timeout: 6000,
};

/** axios 实例 */
const service = axios.create(config);

/** 请求拦截器 */
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

/** 响应拦截器 */
service.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => Promise.reject(error),
);

export default service;
