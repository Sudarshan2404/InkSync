"use client";
import { LoginForm } from "@repo/ui/loginForm";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { requireAuth } from "../../../libraries/auth";
import { userInfo } from "node:os";

export default function LoginClient() {
  const router = useRouter();

  return (
    <>
      <LoginForm
        onLoginSuccess={() => {
          void router.push("/");
        }}
      />
    </>
  );
}
