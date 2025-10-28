"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalContent,
  ModalFooter,
  Button,
  Input,
} from "@heroui/react";
import toast from "react-hot-toast";

import routes from "@/utils/routes";
import ItemList from "@/components/lists/items-list";
import IconManager from "@/utils/icons";
import { UserType } from "@/services/user";
import { Role, roleService } from "@/services/role";
import { useOrganization, useUserType } from "@/components/global-state";

export default function RoleListPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [organization] = useOrganization();
  const [userType] = useUserType();

  useEffect(() => {
    async function loadRoles() {
      try {
        const response = await roleService.getByOrganization(organization.id);

        if (response.success && Array.isArray(response.data)) {
          setRoles(response.data);
        } else {
          // console.error("Failed to load roles", response);
        }
      } catch {
        toast.error("Failed to load roles.");
      }
    }

    if (organization) {
      loadRoles();
    }
  }, [organization]);

  const handleSubmit = async () => {
    if (name.trim().length === 0) {
      toast.error("Role name cannot be empty.");

      return;
    }

    const response = await roleService.createOrUpdate({
      name,
      organizationId: organization.id,
    });

    if (!response) {
      toast.error(response?.message || "Failed to create role.");

      return;
    }

    setRoles((prev) => [...prev, response.data]);
    setIsModalOpen(false);
    setName("");
  };

  return (
    <div className="p-4">
      <ItemList<Role>
        addButtonLabel="Add Role"
        emptyMessage="No roles found. Create a new one!"
        icon={<IconManager.Role className="h-8 w-8" />}
        items={roles}
        renderCard={(role) => (
          <Link
            className="h-full flex flex-col justify-between p-4"
            href={routes.role(role.id)}
          >
            <h2 className="text-lg font-semibold mb-2">{role.name}</h2>
            <p className="text-sm text-gray-500">
              {role.userAssociations.length} members
            </p>
          </Link>
        )}
        title="Roles"
        onAdd={
          userType === UserType.USER ? undefined : () => setIsModalOpen(true)
        }
      />

      <Modal isOpen={isModalOpen} onOpenChange={setIsModalOpen}>
        <ModalContent>
          <ModalHeader>Create a New Role</ModalHeader>
          <ModalBody>
            <Input
              required
              placeholder="Role Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </ModalBody>
          <ModalFooter className="flex justify-center items-center">
            <Button variant="bordered" onPress={() => setIsModalOpen(false)}>
              <IconManager.Close /> Cancel
            </Button>
            <Button
              className={`${name.trim().length === 0 ? "" : "bg-green-600 hover:bg-green-700"} text-white`}
              onPress={handleSubmit}
            >
              <IconManager.Save />
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
