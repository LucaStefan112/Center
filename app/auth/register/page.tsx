"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button, Form, Input } from "@heroui/react";
import toast from "react-hot-toast";

import { authService } from "../../../services/auth";

import routes from "@/utils/routes";
import { useLoading } from "@/components/global-state";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [emailSent, setEmailSent] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [loading, setLoading] = useLoading();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (resendDisabled && countdown === 60) {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timerRef.current!);
            setResendDisabled(false);

            return 60; // Reset for the next use
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resendDisabled]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const { name, email, password, confirmPassword } = form;

    if (!name) return toast.error("Name is required");
    if (!email) return toast.error("Email is required");
    if (!password) return toast.error("Password is required");
    if (password !== confirmPassword)
      return toast.error("Passwords do not match");
    if (password.length < 6)
      return toast.error("Password must be at least 6 characters long");

    try {
      const response = await authService.register({ name, email, password });

      if (!response.success) {
        throw new Error(response.message || "Registration failed");
      }

      setEmailSent(true);
      setLoading(true);
      setResendDisabled(true); // Start countdown immediately
      setCountdown(60); // Reset countdown to 60
      toast.success("Registration successful. Please check your email.");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
      setResendDisabled(false); // Allow resending if the request fails
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <Image
        priority
        alt="Center Logo"
        className="mx-auto mt-10 mb-20"
        height={50}
        src="/images/center/logo_color.png"
        style={{ width: "auto", height: "auto" }}
        width={300}
      />
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
        {emailSent ? (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Check Your Email
            </h2>
            <p className="text-gray-600 mb-4">
              A confirmation email has been sent to <b>{form.email}</b>. Please
              check your inbox.
            </p>
            <Button
              className="w-full bg-primary text-white"
              disabled={resendDisabled}
              onPress={resendDisabled ? undefined : () => handleSubmit()}
            >
              {resendDisabled
                ? `Resend in ${countdown}s`
                : "Resend Activation Email"}
            </Button>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Register</h2>
            <Form className="space-y-5" onSubmit={handleSubmit}>
              <Input
                autoComplete="name"
                className="w-full"
                name="name"
                placeholder="Full Name"
                type="text"
                value={form.name}
                onChange={handleChange}
              />
              <Input
                autoComplete="email"
                className="w-full"
                name="email"
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
              <Input
                autoComplete="new-password"
                className="w-full"
                name="password"
                placeholder="Password"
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
                {loading ? "Registering..." : "Register"}
              </Button>
            </Form>
            <p className="text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <a className="text-primary" href={routes.login}>
                Login
              </a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
