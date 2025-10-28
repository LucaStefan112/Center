"use client";

import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useState } from "react";
import toast from "react-hot-toast";

import ItemList from "@/components/lists/items-list";
import ConfirmModal from "@/components/modals/confirm";
import { organizationService } from "@/services/organization";
import { UserOrganizationAssociation, UserType } from "@/services/user";
import IconManager from "@/utils/icons";
import routes from "@/utils/routes";
import { useUser } from "@/components/global-state";

export default function OrganizationsPage() {
  const [user, setUser] = useUser();
  const [isAddModalOpen, setIsAddModalOpen] = useState<{
    name: string;
  } | null>(null);
  const [isRemoveModalOpen, setIsRemoveModalOpen] =
    useState<UserOrganizationAssociation | null>(null);

  const handleCreate = async () => {
    const response = await organizationService.create({
      name: isAddModalOpen?.name,
    });

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    toast.success("Organization created successfully");
    setUser((prevUser) => ({
      ...prevUser,
      organizationAssociations: [
        response.data,
        ...prevUser.organizationAssociations,
      ],
    }));
    setIsAddModalOpen(null);
  };

  const handleRemove = async () => {
    if (!isRemoveModalOpen) return;

    const response = await organizationService.delete(
      isRemoveModalOpen.organization.id
    );

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    toast.success("Organization removed successfully");
    setUser((prevUser) => ({
      ...prevUser,
      organizationAssociations: prevUser.organizationAssociations.filter(
        (association) => association.id !== isRemoveModalOpen.id
      ),
    }));
    setIsRemoveModalOpen(null);
  };

  return (
    <div className="p-4">
      <ItemList
        addButtonLabel="Create Organization"
        emptyMessage="You are not part of any organization. Join or create one to get started."
        icon={<IconManager.Organization className="h-8 w-8" />}
        items={user?.organizationAssociations || []}
        renderCard={(association: UserOrganizationAssociation) =>
          association.type === UserType.OWNER ? (
            <a
              className={`p-4 bg-white rounded-lg shadow-md flex flex-col gap-2 cursor-pointer border-b-4 border-primary`}
              href={routes.organization(association.organization.id)}
            >
              <h3>{association.organization.name}</h3>
              <div className="flex items-center gap-2">
                <IconManager.Owner />
                <p className="capitalize">{association.type.toLowerCase()}</p>
              </div>
            </a>
          ) : (
            <div
              className={`p-4 bg-white rounded-lg shadow-md flex flex-col gap-2`}
            >
              <h3>{association.organization.name}</h3>
              <div className="flex items-center gap-2">
                {association.type === UserType.ADMIN ? (
                  <IconManager.Admin />
                ) : null}
                {association.type === UserType.USER ? (
                  <IconManager.User />
                ) : null}
                <p className="capitalize">{association.type.toLowerCase()}</p>
              </div>
            </div>
          )
        }
        title="Organizations"
        onAdd={() => setIsAddModalOpen({ name: "" })}
        onDelete={setIsRemoveModalOpen}
      />

      {/* Create Organization */}
      <Modal isOpen={!!isAddModalOpen} onClose={() => setIsAddModalOpen(null)}>
        <ModalContent>
          <ModalHeader>Create Organization</ModalHeader>
          <ModalBody>
            <Input
              placeholder="Organization Name"
              type="text"
              value={isAddModalOpen?.name}
              onChange={(e) => setIsAddModalOpen({ name: e.target.value })}
            />
          </ModalBody>
          <ModalFooter className="flex justify-center">
            <Button
              className="bg-red-500 text-white"
              onPress={() => setIsAddModalOpen(null)}
            >
              <IconManager.Close />
              Cancel
            </Button>
            <Button
              className="bg-green-500 text-white"
              onPress={() => handleCreate()}
            >
              <IconManager.Add />
              Create
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Remove Organization */}
      <ConfirmModal
        isDeletion
        header={
          isRemoveModalOpen?.type === UserType.OWNER
            ? "Remove Organization"
            : "Leave Organization" + ` ${isRemoveModalOpen?.organization.name}`
        }
        isOpen={!!isRemoveModalOpen}
        message={
          isRemoveModalOpen?.type === UserType.OWNER
            ? "Are you sure you want to remove this organization? This action cannot be undone."
            : "Are you sure you want to leave this organization? This action cannot be undone."
        }
        onClose={() => setIsRemoveModalOpen(null)}
        onConfirm={handleRemove}
      />
    </div>
  );
}
