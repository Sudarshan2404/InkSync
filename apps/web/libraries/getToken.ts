import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function getToken() {
  const cookiestore = await cookies();

  const token = cookiestore.get("inksync_token");

  if (!token) {
    return null;
  }

  return token.value;
}
