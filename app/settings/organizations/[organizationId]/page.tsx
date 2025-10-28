"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Button, Card, CardHeader, Input } from "@heroui/react";

import routes from "@/utils/routes";
import { UserType } from "@/services/user";
import { Organization, organizationService } from "@/services/organization";
import ConfirmModal from "@/components/modals/confirm";
import IconManager from "@/utils/icons";
import { useUser } from "@/components/global-state";

export default function OrganizationPage() {
  const [user, setUser] = useUser();
  const [organization, setOrganization] = useState<Organization>(null);
  const { organizationId } = useParams();
  const [changed, setChanged] = useState(false);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (organizationId && user) {
      const selectedOrganization = user?.organizationAssociations.find(
        (assoc) =>
          assoc.organization.id === organizationId &&
          assoc.type === UserType.OWNER,
      )?.organization;

      if (!selectedOrganization) {
        toast.error("Organization not found");
        router.replace(routes.organizations);

        return;
      }

      setOrganization(selectedOrganization);
    }
  }, [organizationId, user]);

  const handleSave = async () => {
    if (!organization || !changed) return;

    const response = await organizationService.update(organization.id, {
      name: organization.name,
    });

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    toast.success("Organization updated successfully");
    setUser((prevUser) => ({
      ...prevUser,
      organizationAssociations: prevUser.organizationAssociations.map(
        (assoc) =>
          assoc.organization.id === organization.id
            ? { ...assoc, organization }
            : assoc,
      ),
    }));
    setChanged(false);
  };

  const handleRemove = async () => {
    if (!organization) return;

    const response = await organizationService.delete(organization.id);

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    toast.success("Organization removed successfully");
    setUser((prevUser) => ({
      ...prevUser,
      organizationAssociations: prevUser.organizationAssociations.filter(
        (assoc) => assoc.organization.id !== organization.id,
      ),
    }));
    setIsRemoveModalOpen(null);
    router.replace(routes.organizations);
  };

  if (!organization) {
    return null;
  }

  return (
    <div className="p-4">
      <Card className="max-w-4xl mx-auto p-8 shadow-lg rounded-xl bg-white mb-10">
        <CardHeader className="flex justify-between items-center p-0 mb-4">
          <h2 className="text-2xl font-semibold flex items-center">
            <IconManager.Organization className="mr-2" /> Organization
          </h2>
          <div className="flex items-center space-x-3">
            {changed && (
              <Button
                className="flex items-center bg-green-600 hover:bg-green-700 text-white"
                variant="bordered"
                onPress={handleSave}
              >
                <IconManager.Save />
                Save
              </Button>
            )}
            <Button
              className="flex items-center bg-red-600 hover:bg-red-700 text-white"
              variant="bordered"
              onPress={() => setIsRemoveModalOpen(true)}
            >
              <IconManager.Delete />
              Delete
            </Button>
          </div>
        </CardHeader>
        <div className="space-y-4">
          <Input
            label="Name"
            type="text"
            value={organization?.name}
            onChange={(e) => {
              setOrganization({ ...organization, name: e.target.value });
              setChanged(true);
            }}
          />
        </div>
      </Card>

      {/* Remove Organization */}
      <ConfirmModal
        isDeletion
        header={`Remove Organization ${organization?.name}`}
        isOpen={!!isRemoveModalOpen}
        message="Are you sure you want to remove this organization? This action cannot be undone."
        onClose={() => setIsRemoveModalOpen(null)}
        onConfirm={handleRemove}
      />
    </div>
  );
}
