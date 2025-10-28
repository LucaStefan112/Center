import { Team } from "./team";
import { User, UserOrganizationAssociation } from "./user";
import { Plan } from "./license";

import { Response } from "@/utils/types";
import { apiClient } from "@/utils/apiClient";

export interface Organization {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  active: boolean;
  users?: User[];
  teams?: Team[];
  plans?: Plan[];
}

export interface CreateOrganizationRequest {
  name: string;
}

export interface UpdateOrganizationRequest extends CreateOrganizationRequest {}

export const organizationService = {
  path: "/organizations",

  async create(
    data: CreateOrganizationRequest,
  ): Promise<Response<UserOrganizationAssociation>> {
    return (await apiClient.post(this.path, data)).data;
  },

  async update(
    id: string,
    data: UpdateOrganizationRequest,
  ): Promise<Response<Organization>> {
    return (await apiClient.put(`${this.path}/${id}`, data)).data;
  },

  async delete(id: string): Promise<Response<void>> {
    return (await apiClient.delete(`${this.path}/${id}`)).data;
  },

  async getInvitationCode(id: string): Promise<
    Response<{
      code: string;
      expiresAt: string;
    }>
  > {
    return (await apiClient.get(`${this.path}/${id}/invitation-code`)).data;
  },

  async refreshInvitationCode(id: string): Promise<
    Response<{
      code: string;
      expiresAt: string;
    }>
  > {
    return (await apiClient.post(`${this.path}/${id}/invitation-code`)).data;
  },

  async deleteInvitationCode(id: string): Promise<Response<void>> {
    return (await apiClient.delete(`${this.path}/${id}/invitation-code`)).data;
  },

  getInvitationLink: (code: string): string => {
    return `${process.env.NEXT_PUBLIC_BASE_URL}/join/${code}`;
  },

  async join(
    code: string,
  ): Promise<Response<UserOrganizationAssociation | null>> {
    return (await apiClient.post(`${this.path}/join/${code}`)).data;
  },
};
