"use client";

import { Suspense } from "react";

import ActivateForm from "./activate-form";

import Loading from "@/components/loading";

export default function ActivateAccount() {
  return (
    <Suspense fallback={<Loading />}>
      <ActivateForm />
    </Suspense>
  );
}
