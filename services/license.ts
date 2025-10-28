import { Organization } from "./organization";
import { User } from "./user";

export enum ServiceType {
  CENTER = "CENTER",
  PROCESSES = "PROCESSES",
}

export enum PlanType {
  FREE = "FREE",
  PRO = "PRO",
  ENTERPRISE = "ENTERPRISE",
}

export interface Plan {
  id: string;
  service: ServiceType;
  type: PlanType;
  organizationId: string;
  createdAt: Date;

  licenses?: License[];
  organization?: Organization;
}

export interface License {
  id: string;
  expiresAt: Date;
  active: boolean;
  createdAt: Date;
  planId: string;
  userId: string | null;

  plan?: Plan;
  user?: User;
}

export const licenseService = {
  path: "/licenses",
};
