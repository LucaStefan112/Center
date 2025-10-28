import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosRequestHeaders,
  AxiosResponse,
} from "axios";

import { authService } from "@/services/auth";
import { ServiceType } from "@/services/license";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

type APIResponse<T = any> =
  | AxiosResponse<T>
  | { data: { success: false; message: string } };

export class CustomApiCaller {
  private static accessToken: string | null = null;
  private static isRefreshing = false;
  private client: AxiosInstance;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }> = [];

  constructor(baseUrl: string) {
    this.client = axios.create({
      baseURL: baseUrl,
      withCredentials: true,
      headers: { Service: ServiceType.CENTER },
    });

    this._attachTokenInterceptor();
    this._attachResponseInterceptor();
  }

  public static setAccessToken(token: string | null) {
    CustomApiCaller.accessToken = token;
  }

  // Unified request handler
  private async _request<T>(
    method: "get" | "post" | "put" | "delete",
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    try {
      return await this.client[method]<T>(url, data, config);
    } catch (err: any) {
      return {
        data: {
          success: false,
          message: err?.response?.data?.message ?? err.message,
        },
      };
    }
  }

  public get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this._request<T>("get", url, undefined, config);
  }

  public post<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return this._request<T>("post", url, data, config);
  }

  public put<T = any>(url: string, data: any, config?: AxiosRequestConfig) {
    return this._request<T>("put", url, data, config);
  }

  public delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this._request<T>("delete", url, undefined, config);
  }

  // Process failed queue after token refresh
  private _processQueue(error: any, token: string | null = null) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      token ? resolve(token) : reject(error);
    });
    this.failedQueue = [];
  }

  private _attachTokenInterceptor() {
    this.client.interceptors.request.use(
      (config) => {
        if (CustomApiCaller.accessToken) {
          config.headers = {
            ...(config.headers || {}),
            Authorization: `Bearer ${CustomApiCaller.accessToken}`,
          } as AxiosRequestHeaders;
        }

        return config;
      },
      (error) => Promise.reject(error),
    );
  }

  private _attachResponseInterceptor() {
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;

        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !originalRequest.url?.includes("/auth")
        ) {
          if (CustomApiCaller.isRefreshing) {
            const token = await new Promise<string>((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            });

            originalRequest.headers = {
              ...(originalRequest.headers || {}),
              Authorization: `Bearer ${token}`,
            };

            return this.client(originalRequest);
          }

          originalRequest._retry = true;
          CustomApiCaller.isRefreshing = true;

          try {
            const { data: newAccessToken } = await authService.refresh();

            CustomApiCaller.setAccessToken(newAccessToken);
            this._processQueue(null, newAccessToken);

            originalRequest.headers = {
              ...(originalRequest.headers || {}),
              Authorization: `Bearer ${newAccessToken}`,
            };

            return this.client(originalRequest);
          } catch (refreshError) {
            this._processQueue(refreshError, null);
            CustomApiCaller.setAccessToken(null);

            throw new Error("UNAUTHORIZED_REDIRECT");
          } finally {
            CustomApiCaller.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      },
    );
  }
}

export const apiClient = new CustomApiCaller(
  process.env.NEXT_PUBLIC_API_URL as string,
);
