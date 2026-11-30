import service from "@/shared/network/axiosService";
import type { AxiosInstance, AxiosRequestConfig } from "axios";

/** 请求封装工厂 */
const createRequest = (instance: AxiosInstance) => {
  return {
    get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
      return instance.get<T>(url, config) as unknown as Promise<T>;
    },
    post<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
      return instance.post<T>(url, data, config) as unknown as Promise<T>;
    },
    put<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
      return instance.put<T>(url, data, config) as unknown as Promise<T>;
    },
    delete<T>(url: string, config?: AxiosRequestConfig) {
      return instance.delete<T>(url, config) as unknown as Promise<T>;
    },
  };
};

/** 请求封装对象 */
const http = createRequest(service);
export { http };
