import { Tooltip } from "@heroui/react";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";

import getUserStyle from "@/utils/user-style";
import routes from "@/utils/routes";
import { UserOrganizationAssociation, UserType } from "@/services/user";

export default function UserCard({
  data,
  className,
  withoutEmail,
  withoutType,
}: {
  data?: UserOrganizationAssociation;
  className?: string;
  withoutEmail?: boolean;
  withoutType?: boolean;
}) {
  if (!data.user) return null;

  const handleCopyEmail = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(data.user?.email);
    toast.success("Email copied to clipboard!");
  };

  return (
    <Link
      href={routes.user(data.user?.id) as string}
      className={`flex flex-col rounded-2xl bg-white ${className}`}
    >
      <div className="flex items-center gap-4">
        <p
          className="flex h-14 w-14 items-center justify-center rounded-full font-semibold text-lg shadow-sm"
          style={{ ...getUserStyle(data.user) }}
        >
          {getUserStyle(data.user).initials}
        </p>

        <div className="flex flex-col flex-1 overflow-hidden h-full">
          <h2 className="text-base font-semibold leading-tight text-gray-900 line-clamp-2 text-left">
            {data.user?.name}
          </h2>

          {!withoutEmail && (
            <Tooltip
              className="bg-primary-500 text-white"
              content="Click to copy email"
              placement="bottom-start"
            >
              <div
                role="button"
                tabIndex={0}
                className="mt-1 w-fit max-w-full truncate text-sm text-gray-500 hover:text-primary-700 hover:underline"
                onClick={handleCopyEmail}
                onKeyDown={(e) => e.key === "Enter" && handleCopyEmail(e)}
              >
                {data.user?.email}
              </div>
            </Tooltip>
          )}
        </div>
      </div>
      {!withoutType && (
        <span
          className={`mt-1 ${data.type === UserType.USER ? "ml-4" : "ml-2"} w-fit text-xs font-medium text-gray-500`}
        >
          {data.type.charAt(0).toUpperCase() + data.type.slice(1).toLowerCase()}
        </span>
      )}
    </Link>
  );
}
