import { ServiceType } from "@/services/license";

export default function getServiceClientUrl(service: ServiceType): string {
  switch (service) {
    case ServiceType.CENTER:
      return "/";
    case ServiceType.PROCESSES:
      return process.env.NEXT_PUBLIC_PROCESSLY_CLIENT;
    default:
      return "/";
  }
}
