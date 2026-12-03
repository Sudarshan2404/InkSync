import { api } from "./api";
import { redirect } from "next/navigation";

export async function requireAuth() {
  try {
    const user = await api.get("/auth/userInfo");

    if (user.status != 200) {
      return null;
    }

    return user;
  } catch (error) {
    console.log(error);
  }
}
