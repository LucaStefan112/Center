import { UserOrganizationAssociation } from "./user";

import { Response } from "@/utils/types";
import { apiClient } from "@/utils/apiClient";

export interface Role {
  id: string;
  name: string;
  organizationId: string;
  organization: {
    id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
  userAssociations: UserOrganizationAssociation[];
}

export interface SetRoleRequest {
  id?: string;
  name: string;
  organizationId?: string;
}

export const roleService = {
  path: "/roles",

  async getByOrganization(organizationId: string): Promise<Response<Role[]>> {
    return (
      await apiClient.get(`${this.path}/by-organization/${organizationId}`)
    ).data;
  },

  async getById(id: string): Promise<Response<Role>> {
    return (await apiClient.get(`${this.path}/${id}`)).data;
  },

  async createOrUpdate(data: SetRoleRequest): Promise<Response<Role>> {
    return (await apiClient.put(this.path, data)).data;
  },

  async delete(id: string): Promise<Response<null>> {
    return (await apiClient.delete(`${this.path}/${id}`)).data;
  },

  async addUsers(roleId: string, ids: string[]): Promise<Response<null>> {
    return (
      await apiClient.post(`${this.path}/${roleId}/add-users`, {
        ids,
      })
    ).data;
  },

  async removeUsers(roleId: string, ids: string[]): Promise<Response<null>> {
    return (
      await apiClient.post(`${this.path}/${roleId}/remove-users`, {
        ids,
      })
    ).data;
  },
};
