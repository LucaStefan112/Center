"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Select, SelectItem } from "@heroui/react";

import { useOrganization, useUser, useUserType } from "./global-state";

import { authService } from "@/services/auth";
import routes from "@/utils/routes";
import IconManager from "@/utils/icons";
import { UserOrganizationAssociation, UserType } from "@/services/user";

export default function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState<{ [key: string]: boolean }>({});
  const [user] = useUser();
  const [userType] = useUserType();
  const [organization, setOrganization] = useOrganization();
  const router = useRouter();

  const toggleMenu = (menu: string) => {
    setMenuOpen((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 text-primary-900 rounded z-50"
        onClick={() => setIsOpen(true)}
      >
        <IconManager.BurgerMenu className="w-7 h-7" />
      </button>

      {/* Overlay to Close Menu on Mobile */}
      {isOpen && (
        <div
          aria-label="Close menu"
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          role="button"
          tabIndex={0}
          onClick={() => setIsOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setIsOpen(false);
            }
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`hidden md:block inset-y-0 left-0 ${isOpen ? "translate-x-0" : "-translate-x-full"} ${isCollapsed ? "w-16" : "w-64"} transform transition-all duration-300`}
      />
      <aside
        className={`fixed inset-y-0 left-0 ${isOpen ? "translate-x-0" : "-translate-x-full"} ${isCollapsed ? "w-16" : "w-64"} bg-primary-900 text-white p-3 transform transition-all duration-300 md:translate-x-0 rounded-r-xl z-50 flex flex-col`}
      >
        {/* Logo or Icon When Collapsed */}
        <div className="flex justify-center my-3">
          {isCollapsed ? (
            <Image
              priority
              alt="Icon"
              height={32}
              src="/images/center/icon_white.png"
              style={{ width: "auto", height: "auto" }}
              width={32}
            />
          ) : (
            <Image
              priority
              alt="Logo"
              height={50}
              src="/images/center/logo_white.png"
              style={{ width: "auto", height: "auto" }}
              width={200}
            />
          )}
        </div>

        <nav className="space-y-2 flex-1">
          {/* Organization select */}
          {!isCollapsed && user?.organizationAssociations.length ? (
            <Select
              aria-label="Select Organization"
              color="secondary"
              selectedKeys={organization ? [organization.id] : []}
              variant="flat"
              onSelectionChange={(e) =>
                setOrganization(
                  user?.organizationAssociations.find(
                    (association) =>
                      association.organization.id === Array.from(e)[0]
                  )?.organization || null
                )
              }
            >
              {user?.organizationAssociations.map(
                (association: UserOrganizationAssociation) => (
                  <SelectItem key={association.organizationId}>
                    {association.organization.name}
                  </SelectItem>
                )
              )}
            </Select>
          ) : null}

          <MenuItem
            collapsed={isCollapsed}
            href={routes.dashboard}
            icon={<IconManager.Dashboard />}
            label="Dashboard"
          />

          {/* Users Section */}
          {organization ? (
            <>
              <MenuItem
                collapsed={isCollapsed}
                href={routes.users}
                icon={<IconManager.User />}
                label="Users"
              />
              <MenuItem
                collapsed={isCollapsed}
                href={routes.teams} // Add the appropriate route for Teams
                icon={<IconManager.Team />} // Icon for Teams
                label="Teams"
              />
              <MenuItem
                collapsed={isCollapsed}
                href={routes.roles} // Add the appropriate route for Roles
                icon={<IconManager.Role />} // Icon for Roles
                label="Roles"
              />
              {[UserType.OWNER, UserType.ADMIN].includes(userType) ? (
                <MenuItem
                  collapsed={isCollapsed}
                  href={routes.plans}
                  icon={<IconManager.Plans />}
                  label="Service Plans"
                />
              ) : null}
            </>
          ) : null}

          {/* Service Menu with Smooth Animation */}
          {!!organization ? (
            <div>
              <button
                className="flex items-center w-full p-2 text-lg rounded hover:bg-opacity-20 hover:bg-white"
                onClick={() => toggleMenu("services")}
              >
                <IconManager.Services
                  className={`text-xl ${isCollapsed ? "w-full" : "mr-3"}`}
                />
                {!isCollapsed && <span>Services</span>}
                {!isCollapsed && (
                  <IconManager.ArrowDown
                    className={`ml-auto transition-transform ${menuOpen["services"] ? "rotate-180" : ""}`}
                  />
                )}
              </button>

              <motion.div
                animate={{
                  height: menuOpen["services"] && !isCollapsed ? "auto" : 0,
                  opacity: menuOpen["services"] && !isCollapsed ? 1 : 0,
                }}
                className="overflow-hidden"
                initial={false}
              >
                <div className="pl-8 space-y-2">
                  <MenuItem
                    collapsed={isCollapsed}
                    href={routes.dashboard}
                    icon={
                      <Image
                        priority
                        alt="Icon"
                        height={22}
                        src="/images/center/icon_white.png"
                        style={{ width: "auto", height: "auto" }}
                        width={22}
                      />
                    }
                    label="Center"
                  />
                  <MenuItem
                    collapsed={isCollapsed}
                    href={routes.processly.home}
                    icon={
                      <Image
                        priority
                        alt="Icon"
                        height={22}
                        src="/images/processly/icon_white.png"
                        style={{ width: "auto", height: "auto" }}
                        width={22}
                      />
                    }
                    label="Processly"
                  />
                </div>
              </motion.div>
            </div>
          ) : null}

          {/* Settings Menu with Smooth Animation */}
          <div>
            <button
              className="flex items-center w-full p-2 text-lg rounded hover:bg-opacity-20 hover:bg-white"
              onClick={() => toggleMenu("settings")}
            >
              <IconManager.Settings
                className={`text-xl ${isCollapsed ? "w-full" : "mr-3"}`}
              />
              {!isCollapsed && <span>Settings</span>}
              {!isCollapsed && (
                <IconManager.ArrowDown
                  className={`ml-auto transition-transform ${menuOpen["settings"] ? "rotate-180" : ""}`}
                />
              )}
            </button>

            <motion.div
              animate={{
                height: menuOpen["settings"] && !isCollapsed ? "auto" : 0,
                opacity: menuOpen["settings"] && !isCollapsed ? 1 : 0,
              }}
              className="overflow-hidden"
              initial={false}
            >
              <div className="pl-8 space-y-2">
                <MenuItem
                  collapsed={isCollapsed}
                  href={routes.profile}
                  icon={<IconManager.Profile />}
                  label="Profile"
                />
                <MenuItem
                  collapsed={isCollapsed}
                  href={routes.organizations}
                  icon={<IconManager.Organization />}
                  label="Organizations"
                />
              </div>
            </motion.div>
          </div>
        </nav>

        {/* Logout Button */}
        <button
          className="flex items-center w-full p-2 text-lg rounded hover:bg-opacity-20 hover:bg-white"
          onClick={async () => {
            await authService.logout();
            router.push(routes.login);
          }}
        >
          <IconManager.Logout
            className={`text-xl ${isCollapsed ? "w-full" : "mr-3"}`}
          />
          {!isCollapsed && "Logout"}
        </button>

        {/* Collapse/Expand Button (Bottom, Hidden on Mobile) */}
        <button
          className="hidden md:flex items-center justify-center w-full p-3 mt-4 bg-white bg-opacity-10 hover:bg-opacity-20 rounded"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? (
            <IconManager.ArrowRight className="w-6 h-6" />
          ) : (
            <IconManager.ArrowLeft className="w-6 h-6" />
          )}
        </button>
      </aside>
    </>
  );
}

// Reusable MenuItem Component
function MenuItem({
  icon,
  label,
  href,
  collapsed,
}: {
  icon?: React.ReactNode;
  label: string;
  href: string;
  collapsed: boolean;
}) {
  return (
    <Link
      className={`flex items-center p-2 text-lg rounded hover:bg-opacity-20 hover:bg-white ${collapsed ? "justify-center" : ""}`}
      href={href}
    >
      {icon && (
        <span
          className={`text-xl ${collapsed ? "flex justify-center w-full" : "mr-3"}`}
        >
          {icon}
        </span>
      )}
      {!collapsed && label}
    </Link>
  );
}
