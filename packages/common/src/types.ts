import { z } from "zod";
import type { Request } from "express";

export const userSchema = z.object({
  username: z
    .string({ message: "Cannot be anything other than a string" })
    .min(3, { message: "username should contain atlest 3 characters" })
    .max(20, { message: "username should contain atlest 3 characters" }),
  password: z
    .string()
    .min(6, { message: "Password should contain atlest 6 characters" }),
  name: z.string({ message: "Cannot be anything other than a string" }),
  email: z.email({ message: "Input a propper email address" }),
});

export const SignInschema = z.object({
  username: z.string().min(6).max(20),
  password: z.string().min(6),
});

export const createRoomSchema = z.object({
  name: z.string().min(3).max(20),
});

export type userType = {
  email: string;
  username: string;
  name: string;
  password: string;
};

export type AuthenticatedRequest = Request & {
  userId?: string;
};
