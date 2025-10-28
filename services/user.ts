import { Team } from "./team";
import { Organization } from "./organization";
import { License, ServiceType } from "./license";
import { Role } from "./role";

import { Response } from "@/utils/types";
import { apiClient } from "@/utils/apiClient";

export enum UserType {
  OWNER = "OWNER",
  ADMIN = "ADMIN",
  USER = "USER",
}

export interface User {
  id: string;
  email: string;
  name: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  organizationAssociations?: UserOrganizationAssociation[];
}

export interface UserOrganizationAssociation {
  id: string;
  userId: string;
  organizationId: string;
  type: UserType;
  createdAt: Date;

  user?: User;
  organization?: Organization;
  roleAssociations?: Role[];
  teamAssociations?: Team[];
  licenses?: License[];
}

export interface InviteUserRequest {
  name: string;
  email: string;
  type: UserType;
}

export interface UpdateSelfRequest {
  name: string;
}
export interface UpdateUserDataRequest {
  id: string;
  name?: string;
  email?: string;
  type?: UserType;
}

export interface UpdateUserLicenseStatusRequest {
  service: ServiceType;
  status: boolean;
}

export const userService = {
  path: "/users",

  async getSelf(): Promise<Response<User | null>> {
    return (await apiClient.get(`${this.path}/self`)).data;
  },

  async updateSelf(data: UpdateSelfRequest): Promise<Response<null>> {
    return (await apiClient.put(`${this.path}/self`, data)).data;
  },

  async getByOrganization(
    organizationId: string,
  ): Promise<Response<UserOrganizationAssociation[]>> {
    return (
      await apiClient.get(`${this.path}/by-organization/${organizationId}`)
    ).data;
  },

  async getByOrganizationAndUser(
    organizationId: string,
    userId: string,
  ): Promise<Response<UserOrganizationAssociation | null>> {
    return (
      await apiClient.get(
        `${this.path}/by-organization/${organizationId}/${userId}`,
      )
    ).data;
  },

  async setType(
    organizationId: string,
    userId: string,
    type: UserType.ADMIN | UserType.USER,
  ): Promise<Response<null>> {
    return (
      await apiClient.post(
        `${this.path}/by-organization/${organizationId}/${userId}/type`,
        {
          type,
        },
      )
    ).data;
  },

  async updateLicenseStatus(
    userId: string,
    data: UpdateUserLicenseStatusRequest,
  ): Promise<Response<License>> {
    return (
      await apiClient.post(
        `${this.path}/${userId}/service-license-status`,
        data,
      )
    ).data;
  },
};
