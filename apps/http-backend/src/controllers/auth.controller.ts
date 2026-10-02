import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { userSchema, SignInschema } from "@repo/common/types";
import { db } from "@repo/database/db";
import bcrypt from "bcrypt";

export const signIn = async (req: Request, res: Response) => {
  try {
    const data = SignInschema.safeParse(req.body);
    if (!data.success) {
      return res.status(400).json({
        message: data.error.flatten().fieldErrors,
      });
    }

    const { username, password } = data.data;
    const user = await db.orm.public.user.findFirst({
      where: {
        username,
      },
    });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User doesnt exist" });
    }

    const matchPass = bcrypt.compare(password, user.password);

    if (!matchPass) {
      return res
        .status(400)
        .json({ success: false, message: "Passwor did not match" });
    }

    res
      .status(200)
      .cookie("inksync_token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "PRODUCTION",
        maxAge: "7*24*60*60*1000",
      })
      .json({ success: true, message: "Logged in successfully" });
  } catch (error) {}
};

export const signUp = async (req: Request, res: Response) => {
  try {
    const data = userSchema.safeParse(req.body);

    if (!data.success) {
      return res.status(400).json({
        message: data.error.flatten().fieldErrors,
      });
    }
  } catch (error) {
    console.error("An error occured while singinup the user ", error);
    res.status(500).json({
      message: "AN Server Error Occured",
    });
  }
};
