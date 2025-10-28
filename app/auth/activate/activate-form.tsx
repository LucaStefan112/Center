"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

import { authService } from "../../../services/auth";

import routes from "@/utils/routes";

export default function ActivateForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      toast.error("Invalid activation link");
      router.replace(routes.login);

      return;
    }

    const activateAccount = async () => {
      const response = await authService.activate(token);

      if (!response.success) {
        toast.error(response.message || "Activation failed");
      } else {
        toast.success("Account activated successfully. Please log in.");
      }
      router.replace(routes.login);
    };

    activateAccount();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-gray-600">Activating your account...</p>
    </div>
  );
}
