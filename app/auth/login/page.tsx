"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Form, Input } from "@heroui/react";
import toast from "react-hot-toast";

import routes from "@/utils/routes";
import { authService } from "@/services/auth";
import { useAccessToken, useUser } from "@/components/global-state";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [, setUser] = useUser();
  const [, setAccessToken] = useAccessToken();
  const router = useRouter();

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    try {
      const response = await authService.login(form);

      if (response.success) {
        toast.success("Logged in successfully");
        setUser(response.data.user);
        setAccessToken(response.data.accessToken);
        router.replace(routes.dashboard);
      } else {
        toast.error(response.message);
      }
    } catch (err: any) {
      setError(err.message || "Failed to login");
      toast.error("Failed to login");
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
        style={{ width: "auto", height: "auto" }}
        width={300}
      />
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Login</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <Form className="space-y-5" onSubmit={handleSubmit}>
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
            autoComplete="current-password"
            className="w-full"
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <Button className="w-full bg-primary text-white" type="submit">
            Login
          </Button>
        </Form>
        <p className="text-sm text-gray-600 mt-4">
          Don&apos;t have an account?{" "}
          <a className="text-primary" href={routes.register}>
            Register
          </a>
        </p>
        <p className="text-sm text-gray-600 mt-2">
          <a className="text-primary" href={routes.changePassword}>
            Forgot password?
          </a>
        </p>
      </div>
    </section>
  );
}
