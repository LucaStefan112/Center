"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import routes from "@/utils/routes";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    router.replace(routes.dashboard);
  }, [router]);

  return (
    <div>
      <p className="text-center mt-44 text-xl text-gray-500">Page not found.</p>
    </div>
  );
}
