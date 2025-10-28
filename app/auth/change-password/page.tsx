"use client";

import { useState } from "react";
import Image from "next/image";
import { Button, Form, Input } from "@heroui/react";
import toast from "react-hot-toast";

import { authService } from "../../../services/auth";

import { useLoading } from "@/components/global-state";

export default function ChangePassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useLoading();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Email is required");

    setLoading(true);
    try {
      await authService.resetPassword({ email });
      setSubmitted(true);
      toast.success("If an account exists, a reset link has been sent.");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to send reset link.",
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
          Reset Password
        </h2>

        {submitted ? (
          <p className="text-gray-600">
            If an account with <b>{email}</b> exists, you&apos;ll receive an
            email with a reset link shortly.
          </p>
        ) : (
          <Form className="space-y-5" onSubmit={handleSubmit}>
            <Input
              autoComplete="email"
              className="w-full"
              name="email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              className="w-full bg-primary text-white"
              disabled={loading}
              type="submit"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </Form>
        )}
      </div>
    </section>
  );
}
