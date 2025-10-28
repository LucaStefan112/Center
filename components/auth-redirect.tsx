"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useUser } from "./global-state";
import Loading from "./loading";

import { userService } from "@/services/user";
import routes from "@/utils/routes";

export function AuthRedirect({ children }: any) {
  const [, setUser] = useUser();
  const router = useRouter();

  useEffect(() => {
    const redirect = async () => {
      const response = await userService.getSelf();

      const pathname = window.location.pathname;

      if (response.success) {
        setUser(response.data);
        // if pathname starts with /auth but is not /auth/redirect, redirect to /
        if (
          pathname.startsWith("/auth") &&
          !pathname.startsWith("/auth/redirect")
        ) {
          router.replace(routes.dashboard);
        }
      } else {
        // if pathname does not start with /auth, or is /auth/redirect, redirect to /auth/login
        if (
          !pathname.startsWith("/auth") ||
          pathname.startsWith("/auth/redirect")
        ) {
          router.replace(routes.login);
        }
      }
    };

    redirect();
  }, [setUser, router]);

  return <Loading>{children}</Loading>;
}
