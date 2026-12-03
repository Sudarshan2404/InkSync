import { redirect } from "next/navigation";
import { requireAuth } from "../../../libraries/auth";
import LoginClient from "./LoginClient";

export default async function LoginPage() {
  const user = await requireAuth();

  if (user) {
    redirect("/");
  }
  return (
    <>
      <LoginClient />
    </>
  );
}
