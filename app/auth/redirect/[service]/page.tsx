"use client";

import { useParams, useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

import { useAccessToken, useOrganization } from "@/components/global-state";
import { authService } from "@/services/auth";
import { ServiceType } from "@/services/license";
import getServiceClientUrl from "@/utils/redirectUrl";
import Loading from "@/components/loading";

export default function RedirectPage() {
  const { service } = useParams<{ service: ServiceType }>();
  const [accessToken] = useAccessToken();
  const [organization] = useOrganization();
  const router = useRouter();

  React.useEffect(() => {
    const getRedirectToken = async () => {
      const response = await authService.getRedirectToken({
        service,
        organizationId: organization.id,
      });

      if (!response.success) {
        toast.error(response.message || "Failed to get redirect token");

        return;
      }

      router.replace(
        getServiceClientUrl(service) + `/redirected?token=${response.data}`,
      );
    };

    if (service && accessToken && organization) {
      getRedirectToken();
    }
  }, [service, accessToken, organization]);

  return <Loading />;
}
