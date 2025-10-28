import { Spinner } from "@heroui/react";
import React from "react";
import { usePathname } from "next/navigation";

import { useLoading, useUser } from "./global-state";

export default function Loading({ children }: { children?: React.ReactNode }) {
  const [loading] = useLoading();
  const [user] = useUser();
  const pathname = usePathname();

  if (loading || (!user && !pathname.startsWith("/auth"))) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-primary-100">
        <Spinner
          aria-label="Loading..."
          className="transform scale-150"
          size="lg"
        />
      </div>
    );
  }

  return <>{children}</>;
}
