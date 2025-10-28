"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { toast } from "react-hot-toast";

import { useUser } from "@/components/global-state";
import { organizationService } from "@/services/organization";
import routes from "@/utils/routes";

export default function JoinOrganization() {
  const [user, setUser] = useUser();
  const router = useRouter();
  const { code } = useParams();
  const hasJoined = useRef(false);

  useEffect(() => {
    if (!user || !code || hasJoined.current) return;

    hasJoined.current = true;

    const joinOrganization = async () => {
      try {
        const response = await organizationService.join(code as string);

        if (!response.success) {
          throw new Error(response.message);
        }

        toast.success(response.message || "Successfully joined organization");
        setUser((prev) => ({
          ...prev,
          organizationAssociations: [
            ...prev.organizationAssociations,
            response.data,
          ].sort((a, b) =>
            a.organization.name.localeCompare(b.organization.name),
          ),
        }));
      } catch (error: any) {
        toast.error(error.message || "Failed to join organization");
      } finally {
        // setLoading(false);
        router.replace(routes.dashboard);
      }
    };

    joinOrganization();
  }, [code, user]);

  return null;
}
