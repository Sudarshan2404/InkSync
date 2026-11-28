"use client";
import { LoginForm } from "@repo/ui/loginForm";
import { useRouter } from "next/navigation";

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
