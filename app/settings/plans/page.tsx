"use client";

import { Card, CardBody, CardHeader } from "@heroui/react";
import React from "react";
import Image from "next/image";

import { useOrganization } from "@/components/global-state";
import { PlanType, ServiceType } from "@/services/license";

export default function ServicePlans() {
  const [organization] = useOrganization();

  function getImageSource(serviceType: ServiceType): string {
    switch (serviceType) {
      case ServiceType.CENTER:
        return "/images/center/logo_color.png";
      case ServiceType.PROCESSES:
        return "/images/processly/logo_color.png";
      default:
        return "";
    }
  }

  function getPlanType(serviceType: ServiceType): string {
    const plan = organization?.plans?.find(
      (plan) => plan.service === serviceType,
    );

    switch (plan?.type) {
      case PlanType.FREE:
        return "Free Plan";
      case PlanType.PRO:
        return "Pro Plan";
      case PlanType.ENTERPRISE:
        return "Enterprise Plan";
      default:
        return "Free Plan";
    }
  }

  function getServiceDescription(serviceType: ServiceType): string {
    switch (serviceType) {
      case ServiceType.CENTER:
        return "Center manages users, roles, teams, and organizational structures. It handles identity, access control, and permissions across all services.";
      case ServiceType.PROCESSES:
        return "Processly is a BPMS for creating, executing, and tracking business workflows. It streamlines operations through automation and process visualization.";
      default:
        return "Service description not available.";
    }
  }

  return (
    <div className="p-4 flex flex-wrap justify-center">
      {Object.values(ServiceType).map((service) => (
        <Card
          key={service}
          className="max-w-lg p-8 shadow-lg rounded-xl bg-white m-10"
        >
          <CardHeader className="p-0 flex flex-col items-center mb-6">
            <Image
              priority
              alt={`${service} Logo`}
              className="mb-8"
              height={50}
              src={getImageSource(service)}
              width={300}
            />
            <h2 className="text-3xl font-semibold mb-2 text-center text-gray-600">
              {getPlanType(service)}
            </h2>
          </CardHeader>
          <CardBody className="w-full py-0">
            <p className="text-gray-600 text-center">
              {getServiceDescription(service)}
            </p>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
