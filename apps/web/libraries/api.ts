import axios from "axios";
import { getToken } from "./getToken";
import { redirect } from "next/navigation";

const backend_url = process.env.BACKEND_URL;

const token = await getToken();

export const api = axios.create({
  baseURL: backend_url,
  withCredentials: true,
  headers: {
    Cookie: `inksync_token=${token}`,
  },
});
