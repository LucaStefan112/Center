"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Button,
  Card,
  CardHeader,
  Select,
  SelectItem,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
  Link,
  CardBody,
  Switch,
} from "@heroui/react";
import toast from "react-hot-toast";

import {
  userService,
  UserType,
  UserOrganizationAssociation,
} from "@/services/user";
import routes from "@/utils/routes";
import ItemList from "@/components/lists/items-list";
import { Team, teamService } from "@/services/team";
import ConfirmModal from "@/components/modals/confirm";
import { Role, roleService } from "@/services/role";
import IconManager from "@/utils/icons";
import { useOrganization, useUserType } from "@/components/global-state";
import { ServiceType } from "@/services/license";

export default function ViewUserPage() {
  const { userId } = useParams();
  const [user, setUser] = useState<UserOrganizationAssociation | null>(null);
  const [organization] = useOrganization();
  const [userType] = useUserType();
  const [roles, setRoles] = useState<Role[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [updateLicense, setUpdateLicense] = useState<{
    service: ServiceType;
    action: "enable" | "disable";
  }>(null);
  const [changeTypeModal, setChangeTypeModal] = useState<
    UserType.ADMIN | UserType.USER | null
  >(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // State for delete confirmation modal
  const [assignModal, setAssignModal] = useState<{
    action: "assign" | "remove";
    type: "role" | "team";
    itemId?: string;
  } | null>(null);
  const [selectedItem, setSelectedItem] = useState<Team | Role | null>();

  useEffect(() => {
    async function fetchData() {
      const response = await userService.getByOrganizationAndUser(
        organization.id,
        userId as string,
      );
      const rolesResponse = await roleService.getByOrganization(
        organization.id,
      );
      const teamsResponse = await teamService.getByOrganization(
        organization.id,
      );

      if (response.success && rolesResponse.success && teamsResponse.success) {
        setUser(response.data);
        setRoles(rolesResponse.data);
        setTeams(teamsResponse.data);
      }
    }

    if (organization && userId) {
      fetchData();
    }
  }, [organization, userId]);

  const changeUserType = async (newType: UserType.ADMIN | UserType.USER) => {
    if (!user) return;

    const response = await userService.setType(
      organization.id,
      user.id,
      newType,
    );

    if (response.success) {
      setUser((prevUser) => {
        if (!prevUser) return null;

        return { ...prevUser, type: newType };
      });
      toast.success("User type updated successfully.");
    } else {
      toast.error(response.message);
    }
  };

  const changeLicenseStatus = async (service: ServiceType, status: boolean) => {
    if (!user) return;

    const response = await userService.updateLicenseStatus(user.id, {
      service,
      status,
    });

    if (!response.success) {
      toast.error(response.message || "Failed to update license status.");

      return;
    }

    toast.success("License status updated successfully.");
    setUser((prevUser) => {
      const licenseExists = prevUser?.licenses.some(
        (l) => l.id === response.data.id,
      );

      // If license was just created, add it. If license already exists, update it in the array.
      return {
        ...prevUser,
        licenses: licenseExists
          ? prevUser?.licenses.map((l) => ({
              ...l,
              active: l.plan.service === service ? status : l.active,
            }))
          : [...prevUser.licenses, response.data],
      };
    });
    setUpdateLicense(null);
  };

  if (!user) {
    return (
      <p className="text-center mt-44 text-xl text-gray-500">User not found.</p>
    );
  }

  return (
    <div className="p-4">
      <Card className="max-w-4xl mx-auto shadow-lg rounded-xl bg-white mb-10 p-8">
        <CardHeader className="flex justify-between items-center p-0 mb-4">
          <h2 className="text-2xl font-semibold flex items-center">
            <IconManager.User className="h-8 w-8 mr-2 text-primary" /> User
            Details
          </h2>
          <div className="flex items-center space-x-3">
            {user.type !== UserType.OWNER &&
            userType !== UserType.USER &&
            userType !== user.type ? (
              <Button
                className="flex items-center bg-red-600 hover:bg-red-700 text-white"
                variant="bordered"
                onPress={() => setIsDeleteModalOpen(true)}
              >
                <IconManager.Delete />
                Delete
              </Button>
            ) : null}
          </div>
        </CardHeader>
        <CardBody className="flex flex-row flex-wrap gap-8 p-0">
          <div className="w-full lg:w-1/2">
            <p className="font-semibold">Name:</p>
            <p className="mb-4">{user.user.name}</p>
            <p className="font-semibold">Email:</p>
            <p className="mb-4">{user.user.email}</p>
            {userType !== UserType.OWNER || user.type === UserType.OWNER ? (
              <>
                <p className="font-semibold mr-2">User Type:</p>
                <div className="flex items-center">
                  {user.type === UserType.OWNER ? (
                    <IconManager.Owner className="h-6 w-6 text-yellow-500" />
                  ) : user.type === UserType.ADMIN ? (
                    <IconManager.Admin className="h-6 w-6 text-blue-500" />
                  ) : (
                    <IconManager.User className="h-6 w-6 text-green-500" />
                  )}
                  <p className="text-lg capitalize ml-2">
                    {user.type.toLowerCase()}
                  </p>
                </div>
              </>
            ) : (
              <Select
                disallowEmptySelection
                label="User Type"
                selectedKeys={[user.type]}
                value={user.type}
                onChange={(e) => {
                  setChangeTypeModal(
                    e.target.value as UserType.ADMIN | UserType.USER,
                  );
                }}
              >
                <SelectItem key={UserType.USER}>
                  {UserType.USER.charAt(0).toUpperCase() +
                    UserType.USER.slice(1).toLowerCase()}
                </SelectItem>
                <SelectItem key={UserType.ADMIN}>
                  {UserType.ADMIN.charAt(0).toUpperCase() +
                    UserType.ADMIN.slice(1).toLowerCase()}
                </SelectItem>
              </Select>
            )}
          </div>
          <div className="">
            <h2 className="text-xl font-semibold">Services Access:</h2>
            <p className="text-gray-400 text-sm mb-4">
              Manage the services this user can access.
            </p>

            {Object.values(ServiceType).map((service) => (
              <div key={service} className="flex items-center mb-4">
                <p className="font-semibold text-xl mr-5 w-32">
                  {service === ServiceType.CENTER
                    ? "Center"
                    : service === ServiceType.PROCESSES
                      ? "Processly"
                      : null}
                </p>
                <Switch
                  disabled
                  isSelected={
                    user.licenses?.find((l) => l.plan.service === service)
                      ?.active
                      ? true
                      : false
                  }
                  size="sm"
                  onValueChange={(enabled) => {
                    if (
                      userType === UserType.USER ||
                      user.type === UserType.OWNER ||
                      userType === user.type
                    ) {
                      toast.error(
                        "You cannot change the license status for this user.",
                      );

                      return;
                    }

                    setUpdateLicense({
                      service,
                      action: enabled ? "enable" : "disable",
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <ItemList<Role>
        addButtonLabel="Add Role"
        className="max-w-4xl mx-auto"
        emptyMessage="No roles found. Assign a new one!"
        icon={<IconManager.Role className="h-8 w-8" />}
        items={user.roleAssociations || []}
        renderCard={(role) => (
          <Link
            className="h-full flex flex-col justify-between p-4 text-lg font-semibold mb-2"
            href={routes.role(role.id)}
          >
            {role.name}
          </Link>
        )}
        sortField="name"
        title="Roles"
        onAdd={
          [UserType.ADMIN, UserType.OWNER].includes(userType)
            ? () =>
                setAssignModal({
                  type: "role",
                  action: "assign",
                })
            : undefined
        }
        onDelete={
          [UserType.ADMIN, UserType.OWNER].includes(userType)
            ? (role) =>
                setAssignModal({
                  type: "role",
                  action: "remove",
                  itemId: role.id,
                })
            : undefined
        }
      />

      <ItemList<Team>
        addButtonLabel="Add Team"
        className="max-w-4xl mx-auto pt-10"
        emptyMessage="No teams found. Assign a new one!"
        icon={<IconManager.Team className="h-8 w-8" />}
        items={user.teamAssociations || []}
        renderCard={(team) => (
          <Link
            className="h-full flex flex-col justify-between p-4 text-lg font-semibold"
            href={routes.team(team.id)}
          >
            {team.name}
          </Link>
        )}
        sortField="name"
        title="Teams"
        onAdd={
          [UserType.ADMIN, UserType.OWNER].includes(userType)
            ? () =>
                setAssignModal({
                  type: "team",
                  action: "assign",
                })
            : undefined
        }
        onDelete={
          [UserType.ADMIN, UserType.OWNER].includes(userType)
            ? (team) =>
                setAssignModal({
                  type: "team",
                  action: "remove",
                  itemId: team.id,
                })
            : undefined
        }
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isDeletion
        header="Confirm Deletion"
        isOpen={isDeleteModalOpen}
        message="Are you sure you want to delete this user? This action cannot be undone."
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => {
          setIsDeleteModalOpen(false);
        }}
      />

      {/* Assign Role/Team Modal */}
      <Modal
        isDismissable={false}
        isOpen={assignModal?.action === "assign"}
        onClose={() => {
          setSelectedItem(null);
          setAssignModal(null);
        }}
      >
        <ModalContent>
          <ModalHeader>
            <h2 className="text-xl font-semibold">
              Assign new {assignModal?.type}
            </h2>
          </ModalHeader>
          <ModalBody>
            <Select
              label={
                assignModal?.type === "role" ? "Select Role" : "Select Team"
              }
              selectedKeys={[selectedItem?.id as string]}
              onSelectionChange={(selection) =>
                setSelectedItem(
                  (assignModal?.type === "role" ? roles : teams)?.find(
                    (item) => item.id === Array.from(selection)[0],
                  ),
                )
              }
            >
              {(assignModal?.type === "role" ? roles : teams)
                .filter(
                  (item) =>
                    !(
                      (assignModal?.type === "role"
                        ? user?.roleAssociations
                        : user?.teamAssociations) || []
                    )?.find((thisItem) => thisItem.id === item.id),
                )
                .map((item) => (
                  <SelectItem key={item.id} textValue={item.name}>
                    {item.name}
                  </SelectItem>
                ))}
            </Select>
          </ModalBody>
          <ModalFooter className="flex justify-center items-center">
            <Button variant="bordered" onPress={() => setAssignModal(null)}>
              <IconManager.Close /> Cancel
            </Button>
            <Button
              className={`${selectedItem ? "bg-green-600 hover:bg-green-700" : "bg-gray-300 hover:bg-gray-400"} text-white`}
              disabled={!selectedItem}
              variant="bordered"
              onPress={async () => {
                if (!selectedItem) {
                  return;
                }

                try {
                  const response = await (assignModal?.type === "role"
                    ? roleService.addUsers(selectedItem.id, [user?.id!])
                    : teamService.addUsers(selectedItem.id, [user?.id!]));

                  if (response.success) {
                    setUser((prevUser) =>
                      prevUser
                        ? {
                            ...prevUser,
                            ...(assignModal?.type === "role"
                              ? {
                                  roleAssociations: [
                                    ...prevUser.roleAssociations,
                                    selectedItem,
                                  ],
                                }
                              : {
                                  teamAssociations: [
                                    ...prevUser.teamAssociations,
                                    selectedItem,
                                  ],
                                }),
                          }
                        : null,
                    );
                    setTimeout(() => setSelectedItem(null));
                    setAssignModal(null);
                  } else {
                    toast.error(response.message);
                  }
                } catch (error: any) {
                  toast.error(error.message);
                }
              }}
            >
              <IconManager.Save />
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Confirm Remove Role/Team Modal */}
      <ConfirmModal
        header="Confirm Deletion"
        isOpen={assignModal?.action === "remove"}
        message={`Are you sure you want to remove this ${assignModal?.type}?`}
        onClose={() => setAssignModal(null)}
        onConfirm={async () => {
          if (!assignModal?.itemId) {
            return;
          }

          try {
            const response = await (assignModal?.type === "role"
              ? roleService.removeUsers(assignModal.itemId, [user?.id!])
              : teamService.removeUsers(assignModal.itemId, [user?.id!]));

            if (response.success) {
              setUser((prevUser) =>
                prevUser
                  ? {
                      ...prevUser,
                      ...(assignModal.type === "role"
                        ? {
                            roleAssociations: prevUser.roleAssociations.filter(
                              (role) => role.id !== assignModal.itemId,
                            ),
                          }
                        : {
                            teamAssociations: prevUser.teamAssociations.filter(
                              (team) => team.id !== assignModal.itemId,
                            ),
                          }),
                    }
                  : null,
              );
              setAssignModal(null);
            }
          } catch (error: any) {
            toast.error(error.message);
          }
        }}
      />

      {/* Confirm change user type modal */}
      <ConfirmModal
        header="Change User Type"
        isOpen={!!changeTypeModal}
        message={`Are you sure you want to change this user's type to ${changeTypeModal}?`}
        onClose={() => setChangeTypeModal(null)}
        onConfirm={() => {
          if (changeTypeModal) {
            changeUserType(changeTypeModal);
          }
          setChangeTypeModal(null);
        }}
      />

      {/* Confirm License Status Change */}
      <ConfirmModal
        header={`Confirm ${updateLicense?.action} License`}
        isOpen={!!updateLicense}
        message={`Are you sure you want to ${updateLicense?.action} this license?`}
        onClose={() => setUpdateLicense(null)}
        onConfirm={() => {
          if (updateLicense) {
            changeLicenseStatus(
              updateLicense.service,
              updateLicense.action === "enable",
            );
          }
          setUpdateLicense(null);
        }}
      />
    </div>
  );
}
