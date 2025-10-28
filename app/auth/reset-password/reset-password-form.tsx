"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Form, Input } from "@heroui/react";
import toast from "react-hot-toast";

import { authService } from "../../../services/auth";

import routes from "@/utils/routes";
import { useLoading } from "@/components/global-state";

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useLoading();

  const token = searchParams.get("token") || "";

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing token.");
      router.replace(routes.login);
    }
  }, [token, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { password, confirmPassword } = form;

    if (!password) return toast.error("Password is required");
    if (password !== confirmPassword)
      return toast.error("Passwords do not match");

    setLoading(true);
    try {
      const response = await authService.changePassword({ token, password });

      if (!response.success) {
        toast.error(response.message || "Failed to change password.");

        return;
      }

      toast.success("Password changed successfully. Please log in.");
      router.replace(routes.login);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to change password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <Image
        priority
        alt="Center Logo"
        className="mx-auto mt-10 mb-20"
        height={50}
        src="/images/center/logo_color.png"
        width={300}
      />
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Change Password
        </h2>
        <Form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            autoComplete="new-password"
            className="w-full"
            name="password"
            placeholder="New Password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <Input
            autoComplete="new-password"
            className="w-full"
            name="confirmPassword"
            placeholder="Confirm Password"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <Button
            className="w-full bg-primary text-white"
            disabled={loading}
            type="submit"
          >
            {loading ? "Changing..." : "Change Password"}
          </Button>
        </Form>
      </div>
    </section>
  );
}
