"use client";

import Link from "next/link";
import {
  useOrganization,
  useUser,
  useUserType,
} from "@/components/global-state";
import {
  FaUserAlt,
  FaBuilding,
  FaPlusCircle,
  FaSignInAlt,
} from "react-icons/fa";
import UserCard from "@/components/user-card";
import routes from "@/utils/routes";

export default function DashboardPage() {
  const [organization] = useOrganization();
  const [user] = useUser();
  const [userType] = useUserType();

  return (
    <div className="min-h-screen flex justify-center p-6">
      {organization && user ? (
        <main className="w-full max-w-4xl">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                Welcome to {organization?.name}
              </h2>
              <p className="mt-3 text-slate-600 text-sm md:text-base">
                Manage projects, invite teammates, and track progress — make it
                yours.
              </p>

              <div className="mt-8 flex flex-col flex-row gap-6">
                <div className="text-xs uppercase text-slate-400 flex items-center">
                  Signed in as <b className="ml-1">{userType}</b>
                </div>

                {user ? (
                  <UserCard
                    withoutType
                    data={{
                      ...user.organizationAssociations.find(
                        (u) => u?.organizationId === organization?.id
                      ),
                      user,
                    }}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </main>
      ) : (
        <div className="w-full max-w-2xl text-center">
          <div className="rounded-2xl p-8 md:p-12 bg-white/80 backdrop-blur-md shadow-lg">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-slate-100 to-sky-100 mx-auto">
              <FaBuilding className="w-8 h-8 text-slate-600" />
            </div>
            <h2 className="mt-6 text-2xl font-extrabold text-slate-900">
              No organization yet
            </h2>
            <p className="mt-3 text-slate-600">
              You don’t have an organization selected. Create a new one or join
              an existing organization to start using the app.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href={routes.organizations}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition"
              >
                <FaPlusCircle className="w-4 h-4" />
                Create organization
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
