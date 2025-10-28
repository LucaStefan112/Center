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

import { Team, teamService } from "@/services/team";
import routes from "@/utils/routes";
import ItemList from "@/components/lists/items-list";
import IconManager from "@/utils/icons";
import { UserType } from "@/services/user";
import {
  useLoading,
  useOrganization,
  useUserType,
} from "@/components/global-state";

export default function TeamListPage() {
  const [organization] = useOrganization();
  const [userType] = useUserType();
  const [loading] = useLoading();
  const [teams, setTeams] = useState<Team[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    async function loadTeams() {
      try {
        const response = await teamService.getByOrganization(organization.id);

        if (response.success && Array.isArray(response.data)) {
          setTeams(response.data);
        } else {
          // console.error("Failed to load teams", response);
        }
      } catch {
        toast.error("Failed to load teams.");
      }
    }

    if (organization) {
      loadTeams();
    }
  }, [organization]);

  const handleSubmit = async () => {
    const response = await teamService.createOrUpdate({
      name,
      organizationId: organization.id,
    });

    if (!response) {
      toast.error(response?.message || "Failed to create team.");

      return;
    }

    setTeams((prev) => [...prev, response.data]);
    setIsModalOpen(false);
    setName("");
  };

  return (
    <div className="p-4">
      <ItemList<Team>
        addButtonLabel="Add Team"
        emptyMessage="No teams found. Create a new one!"
        icon={<IconManager.Team className="h-8 w-8" />}
        items={teams}
        renderCard={(team) => (
          <Link
            className="h-full flex flex-col justify-between p-4"
            href={routes.team(team.id)}
          >
            <h2 className="text-lg font-semibold mb-2">{team.name}</h2>
            <p className="text-sm text-gray-500">
              {team.userAssociations.length} members
            </p>
          </Link>
        )}
        title="Teams"
        onAdd={
          userType === UserType.USER ? undefined : () => setIsModalOpen(true)
        }
      />

      <Modal isOpen={isModalOpen} onOpenChange={setIsModalOpen}>
        <ModalContent>
          <ModalHeader>Create a New Team</ModalHeader>
          <ModalBody>
            <Input
              required
              placeholder="Team Name"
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
              className={`${name.trim().length === 0 || loading ? "" : "bg-green-600 hover:bg-green-700"} text-white`}
              disabled={name.trim().length === 0 || loading}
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
