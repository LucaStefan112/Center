import { UserOrganizationAssociation } from "./user";

import { Response } from "@/utils/types";
import { apiClient } from "@/utils/apiClient";

export interface Team {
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

export interface SetTeamRequest {
  id?: string;
  name: string;
  organizationId?: string;
}

export const teamService = {
  path: "/teams",

  async getByOrganization(organizationId: string): Promise<Response<Team[]>> {
    return (
      await apiClient.get(`${this.path}/by-organization/${organizationId}`)
    ).data;
  },

  async getById(id: string): Promise<Response<Team>> {
    return (await apiClient.get(`${this.path}/${id}`)).data;
  },

  async createOrUpdate(data: SetTeamRequest): Promise<Response<Team>> {
    return (await apiClient.put(this.path, data)).data;
  },

  async delete(id: string): Promise<Response<null>> {
    return (await apiClient.delete(`${this.path}/${id}`)).data;
  },

  async addUsers(teamId: string, ids: string[]): Promise<Response<null>> {
    return (
      await apiClient.post(`${this.path}/${teamId}/add-users`, {
        ids,
      })
    ).data;
  },

  async removeUsers(teamId: string, ids: string[]): Promise<Response<null>> {
    return (
      await apiClient.post(`${this.path}/${teamId}/remove-users`, {
        ids,
      })
    ).data;
  },
};
