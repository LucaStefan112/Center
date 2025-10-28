"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button, Card, CardHeader, Input } from "@heroui/react";

import { userService } from "@/services/user";
import IconManager from "@/utils/icons";
import { useUser } from "@/components/global-state";

export default function ProfilePage() {
  const [user, setUser] = useUser();
  const [changed, setChanged] = useState(false);
  const [currentData, setCurrentData] = useState(null);

  useEffect(() => {
    if (user) {
      setCurrentData(user);
    }
  }, [user]);

  const handleSave = async () => {
    if (!currentData || !changed) return;

    const response = await userService.updateSelf({
      name: currentData.name,
    });

    if (!response.success) {
      toast.error(response.message);

      return;
    }

    toast.success("Profile updated successfully");
    setUser((prevUser) => ({
      ...prevUser,
      name: currentData.name,
    }));
    setChanged(false);
  };

  return (
    <div className="p-4">
      <Card className="max-w-4xl mx-auto p-8 shadow-lg rounded-xl bg-white mb-10">
        <CardHeader className="flex justify-between items-center p-0 mb-4">
          <h2 className="text-2xl font-semibold flex items-center">
            <IconManager.User className="mr-2" /> Profile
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
          </div>
        </CardHeader>
        <div className="space-y-4">
          <Input
            label="Name"
            type="text"
            value={currentData?.name}
            onChange={(e) => {
              setCurrentData({ ...currentData, name: e.target.value });
              setChanged(true);
            }}
          />

          <Input
            label="Email"
            type="email"
            value={currentData?.email}
            readOnly
          />
        </div>
      </Card>
    </div>
  );
}
