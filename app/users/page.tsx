"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Tooltip,
} from "@heroui/react";
import moment from "moment";

import {
  UserOrganizationAssociation,
  userService,
  UserType,
} from "@/services/user";
import ItemList from "@/components/lists/items-list";
import UserCard from "@/components/user-card";
import IconManager from "@/utils/icons";
import { organizationService } from "@/services/organization";
import ConfirmModal from "@/components/modals/confirm";
import { useOrganization, useUserType } from "@/components/global-state";

export default function UserListPage() {
  const [organization] = useOrganization();
  const [userType] = useUserType();
  const [users, setUsers] = useState<UserOrganizationAssociation[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invitationCode, setInvitationCode] = useState<{
    code: string | null;
    expiresAt: string | null;
  } | null>(null);
  const [confirmCodeAction, setConfirmCodeAction] = useState<
    "generate" | "delete"
  >(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await userService.getByOrganization(organization.id);

      if (!response.success) {
        toast.error(response.message);

        return;
      }

      setUsers(response.data);
    };

    if (organization) {
      fetchUsers();
    }
  }, [organization]);

  const fetchInvitationCode = async () => {
    if (!organization) return;

    const response = await organizationService.getInvitationCode(
      organization.id,
    );

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    setInvitationCode(response.data);
  };

  const generateNewInvitationCode = async () => {
    if (!organization) return;

    const response = await organizationService.refreshInvitationCode(
      organization.id,
    );

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    setInvitationCode(response.data);
    toast.success("New invitation code generated successfully!");
  };

  const deleteInvitationCode = async () => {
    if (!organization) return;

    const response = await organizationService.deleteInvitationCode(
      organization.id,
    );

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    setInvitationCode(null);
    toast.success("Invitation code deleted successfully!");
  };

  useEffect(() => {
    if (organization && isModalOpen && !invitationCode) {
      fetchInvitationCode();
    }
  }, [organization, isModalOpen]);

  return (
    <div className="p-4">
      <ItemList<UserOrganizationAssociation>
        addButtonLabel="Invite User"
        emptyMessage="No users found. Invite a new one!"
        icon={<IconManager.User className="h-8 w-8" />}
        items={users}
        renderCard={(user) => (
          <UserCard className="w-full h-full py-3 px-2" data={user} />
        )}
        title="Users"
        onAdd={
          [UserType.ADMIN, UserType.OWNER].includes(userType)
            ? () => setIsModalOpen(true)
            : undefined
        }
      />

      <Modal isOpen={!!isModalOpen} onOpenChange={setIsModalOpen}>
        <ModalContent>
          <ModalHeader>Invite User</ModalHeader>
          <ModalBody>
            {invitationCode?.code ? (
              <div className="text-center">
                <Tooltip
                  content="Click to copy invitation link"
                  placement="top"
                >
                  <button
                    className="text-lg font-semibold hover:underline hover:text-blue-600 cursor-pointer"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        organizationService.getInvitationLink(
                          invitationCode.code,
                        ),
                      );
                      toast.success("Invitation link copied to clipboard!");
                    }}
                  >
                    {organizationService.getInvitationLink(invitationCode.code)}
                  </button>
                </Tooltip>
                <p className="text-sm text-gray-500">
                  {`${new Date(invitationCode?.expiresAt) < new Date() ? "Expired" : "Expires"} at: ${moment(
                    invitationCode.expiresAt,
                  ).format("DD.MM.YYYY HH:mm")}`}
                </p>
              </div>
            ) : (
              <p className="text-center">
                There is no invitation code available.
              </p>
            )}
          </ModalBody>
          <ModalFooter className="flex justify-center">
            <Button onPress={() => setIsModalOpen(false)}>
              <IconManager.Close />
              Close
            </Button>
            <Button
              className="bg-blue-500 hover:bg-blue-600 text-white"
              onPress={() => setConfirmCodeAction("generate")}
            >
              <IconManager.Add />
              Generate New
            </Button>
            {invitationCode?.code ? (
              <Button
                className="bg-red-500 hover:bg-red-600 text-white"
                onPress={() => setConfirmCodeAction("delete")}
              >
                <IconManager.Delete />
                Delete
              </Button>
            ) : null}
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Confirm Code action modal */}
      <ConfirmModal
        header={
          confirmCodeAction === "generate" ? "Generate New Code" : "Delete Code"
        }
        isDeletion={confirmCodeAction === "delete"}
        isOpen={!!confirmCodeAction}
        message={
          confirmCodeAction === "generate"
            ? "Are you sure you want to generate a new invitation code? This will invalidate the current code."
            : "Are you sure you want to delete the invitation code? This action cannot be undone."
        }
        onClose={() => setConfirmCodeAction(null)}
        onConfirm={() => {
          if (confirmCodeAction === "generate") {
            generateNewInvitationCode();
          } else if (confirmCodeAction === "delete") {
            deleteInvitationCode();
          }
          setConfirmCodeAction(null);
        }}
      />
    </div>
  );
}
