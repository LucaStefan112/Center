import { User } from "./user";
import { ServiceType } from "./license";

import { Response } from "@/utils/types";
import { apiClient } from "@/utils/apiClient";

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ActivateRequest {
  accessToken: string;
  refreshToken: string;
}

export interface ResetPasswordRequest {
  email: string;
}

export interface ChangePasswordRequest {
  token: string;
  password: string;
}

export interface GetRedirectTokenRequest {
  service: ServiceType;
  organizationId: string;
}

export const authService = {
  path: "/auth",

  async register(data: RegisterRequest): Promise<Response<null>> {
    return (await apiClient.post(this.path + "/register", data)).data;
  },

  async login(data: LoginRequest): Promise<
    Response<{
      accessToken: string;
      user: User;
    }>
  > {
    return (await apiClient.post(this.path + "/login", data)).data;
  },

  async activate(token: string): Promise<Response<null>> {
    return (await apiClient.post(this.path + "/activate" + `?token=${token}`))
      .data;
  },

  async resetPassword(data: ResetPasswordRequest): Promise<Response<null>> {
    return (await apiClient.post(this.path + "/request-password-reset", data))
      .data;
  },

  async changePassword(data: ChangePasswordRequest): Promise<Response<null>> {
    return (await apiClient.post(this.path + "/change-password", data)).data;
  },

  async getRedirectToken(
    data: GetRedirectTokenRequest,
  ): Promise<Response<string>> {
    return (await apiClient.post(this.path + "/redirect", data)).data;
  },

  async refresh(): Promise<Response<string>> {
    return (await apiClient.post(this.path + "/refresh")).data;
  },

  async logout(): Promise<Response<null>> {
    return (await apiClient.post(this.path + "/logout")).data;
  },
};
