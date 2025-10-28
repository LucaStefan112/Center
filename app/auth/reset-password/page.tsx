"use client";

import { Suspense } from "react";

import ResetPasswordForm from "./reset-password-form";

import Loading from "@/components/loading";

export default function ResetPassword() {
  return (
    <Suspense fallback={<Loading />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
