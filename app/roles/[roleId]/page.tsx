"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Button,
  Card,
  CardHeader,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Select,
  SelectItem,
} from "@heroui/react";
import toast from "react-hot-toast";

import {
  UserOrganizationAssociation,
  userService,
  UserType,
} from "@/services/user";
import routes from "@/utils/routes";
import ItemList from "@/components/lists/items-list";
import UserCard from "@/components/user-card";
import ConfirmModal from "@/components/modals/confirm";
import IconManager from "@/utils/icons";
import { Role, roleService } from "@/services/role";
import { useOrganization, useUserType } from "@/components/global-state";

export default function ViewRolePage() {
  const { roleId } = useParams();
  const [organization] = useOrganization();
  const [userType] = useUserType();
  const [role, setRole] = useState<Role | null>(null);
  const [users, setUsers] = useState<UserOrganizationAssociation[]>([]);
  const [changed, setChanged] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isRemoveUserModalOpen, setIsRemoveUserModalOpen] =
    useState<UserOrganizationAssociation>(null);
  const [selectedUsers, setSelectedUsers] = useState<
    UserOrganizationAssociation[]
  >([]);
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      const roleResponse = await roleService.getById(roleId as string);

      if (!roleResponse.success) {
        toast.error(roleResponse.message || "Failed to load role.");

        return;
      }

      setRole(roleResponse.data);

      const userResponse = await userService.getByOrganization(organization.id);

      if (!userResponse.success) {
        toast.error(userResponse.message || "Failed to load users.");

        return;
      }

      setUsers(userResponse.data);
    }

    if (roleId && organization) {
      fetchData();
    }
  }, [roleId, organization]);

  const handleSave = async () => {
    if (!role) return;

    const response = await roleService.createOrUpdate({
      id: role.id,
      name: role.name,
    });

    if (!response.success) {
      toast.error(response.message || "Failed to save role.");

      return;
    }

    setRole((prevRole) => ({ ...prevRole, name: response.data.name }));

    const userResponse = await userService.getByOrganization(organization.id);

    if (!userResponse.success) {
      toast.error(userResponse.message || "Failed to load users.");

      return;
    }

    setUsers(userResponse.data);

    toast.success("Role saved successfully.");
    setChanged(false);
  };

  const handleDelete = async () => {
    if (!role) return;

    const response = await roleService.delete(role.id);

    if (!response.success) {
      toast.error(response.message || "Failed to delete role.");

      return;
    }

    toast.success("Role deleted successfully.");
    router.replace(routes.roles);
    setIsDeleteModalOpen(false);
  };

  const handleAddUsers = async () => {
    if (!role || selectedUsers.length === 0) return;

    const response = await roleService.addUsers(
      role.id,
      selectedUsers.map((user) => user.id),
    );

    if (!response.success) {
      toast.error(response.message || "Failed to add users to role.");

      return;
    }

    setRole((prev) => ({
      ...prev,
      userAssociations: [
        ...(prev.userAssociations || []),
        ...selectedUsers,
      ].sort((a, b) => a.user.name.localeCompare(b.user.name)),
    }));
    setIsAddUserModalOpen(false);
    setSelectedUsers([]);
  };

  const handleRemoveUser = async () => {
    if (!role) return;

    const response = await roleService.removeUsers(role.id, [
      isRemoveUserModalOpen.id,
    ]);

    if (!response.success) {
      toast.error(response.message || "Failed to remove user from role.");

      return;
    }

    setRole((prev) => ({
      ...prev,
      userAssociations: (prev.userAssociations || []).filter(
        (u) => u.id !== isRemoveUserModalOpen.id,
      ),
    }));
    setIsRemoveUserModalOpen(null);
  };

  if (!role) {
    return (
      <p className="text-center mt-44 text-xl text-gray-500">Role not found.</p>
    );
  }

  return (
    <div className="p-4">
      <Card className="max-w-4xl mx-auto p-8 shadow-lg rounded-xl bg-white mb-10">
        <CardHeader className="flex justify-between items-center p-0 mb-4">
          <h2 className="text-2xl font-semibold flex items-center space-x-2">
            <IconManager.Role className="h-8 w-8 text-primary-600 mr-2" /> Role
            Data
          </h2>
          {userType !== UserType.USER ? (
            <div className="flex items-center space-x-3">
              {changed && (
                <Button
                  className="flex items-center bg-green-600 hover:bg-green-700 text-white"
                  variant="bordered"
                  onPress={handleSave}
                >
                  <IconManager.Save /> Save
                </Button>
              )}
              <Button
                className="flex items-center bg-red-600 hover:bg-red-700 text-white"
                variant="bordered"
                onPress={() => setIsDeleteModalOpen(true)} // Open confirmation modal
              >
                <IconManager.Delete /> Delete
              </Button>
            </div>
          ) : null}
        </CardHeader>
        <div className="space-y-4">
          {userType === UserType.USER ? (
            <p className="text-lg font-semibold">Role Name: {role.name}</p>
          ) : (
            <Input
              label="Role Name"
              type="text"
              value={role?.name}
              onChange={(e) => {
                setRole({ ...role, name: e.target.value });
                setChanged(true);
              }}
            />
          )}
        </div>
      </Card>

      <ItemList<UserOrganizationAssociation>
        addButtonLabel="Add User"
        className="max-w-4xl mx-auto"
        emptyMessage="There are no users in this role."
        icon={<IconManager.User className="h-8 w-8" />}
        items={role?.userAssociations || []}
        renderCard={(user) => (
          <UserCard className="w-full h-full py-3 px-2" data={user} />
        )}
        title="Users"
        onAdd={
          userType === UserType.USER
            ? undefined
            : () => setIsAddUserModalOpen(true)
        }
        onDelete={
          userType === UserType.USER
            ? undefined
            : (user) => setIsRemoveUserModalOpen(user)
        }
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isDeletion
        header="Confirm Deletion"
        isOpen={isDeleteModalOpen}
        message="Are you sure you want to delete this role? This action cannot be undone."
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
      />

      {/* Modal for adding users */}
      <Modal
        isDismissable={false}
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onOpenChange={setIsAddUserModalOpen}
      >
        <ModalContent>
          <ModalHeader>
            <h2 className="text-xl font-semibold">Add Users to Role</h2>
          </ModalHeader>
          <ModalBody>
            <Select
              label="Select users to add to the role"
              selectedKeys={selectedUsers.map((user) => user.id)}
              selectionMode="multiple"
              onSelectionChange={(selection) =>
                setSelectedUsers(
                  Array.from(selection).map((id) =>
                    users.find((user) => user.id === id),
                  ) as UserOrganizationAssociation[],
                )
              }
            >
              {users
                .filter(
                  (user) =>
                    !role.userAssociations.some((u) => u.id === user.id),
                )
                .map((user) => (
                  <SelectItem key={user.id} textValue={user.user.name}>
                    {user.user.name}
                  </SelectItem>
                ))}
            </Select>
          </ModalBody>
          <ModalFooter className="flex justify-center items-center">
            <Button
              variant="bordered"
              onPress={() => setIsAddUserModalOpen(false)}
            >
              <IconManager.Close /> Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              color="primary"
              disabled={selectedUsers.length === 0}
              variant="bordered"
              onPress={handleAddUsers}
            >
              <IconManager.Save />
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Confirm Remove User Modal */}
      <ConfirmModal
        isDeletion
        header="Confirm User Removal"
        isOpen={!!isRemoveUserModalOpen}
        message="Are you sure you want to remove this user from the role? This action cannot be undone."
        onClose={() => setIsRemoveUserModalOpen(null)}
        onConfirm={handleRemoveUser}
      />
    </div>
  );
}
