import { Request, Response } from "express";
import { createToken } from "../services/createToken.service.js";
import { userSchema, SignInschema, userType } from "@repo/common/types";
import { db } from "@repo/database";
import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "@repo/backend-common/config";

export const signIn = async (req: Request, res: Response) => {
  try {
    const data = SignInschema.safeParse(req.body);
    if (!data.success) {
      return res.status(400).json({
        message: data.error.flatten().fieldErrors,
      });
    }

    const { username, password } = data.data;
    const users = await db.orm.public!.User!.where((u: any) =>
      u.username.eq(username),
    );

    const user = await users.first();

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User dont exist, create a new account",
      });
    }

    const matchPass = await bcrypt.compare(password, user.password);

    if (!matchPass) {
      return res
        .status(400)
        .json({ success: false, message: "Password did not match" });
    }

    const inksync_token = await createToken(user.id);

    if (!inksync_token) {
      return res.status(500).json({
        success: false,
        message: "Unable to create authentication token",
      });
    }

    res
      .status(200)
      .cookie("inksync_token", inksync_token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ success: true, message: "Logged in successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Internal Server Error occured" });
    console.error("An Error occured while signing in ", error);
  }
};

export const signUp = async (req: Request, res: Response) => {
  try {
    const data = userSchema.safeParse(req.body);

    if (!data.success) {
      return res.status(400).json({
        message: data.error.flatten().fieldErrors,
      });
    }

    const { name, username, email, password } = data.data;

    const userExist = await db.orm
      .public!.User!.where((u: any) => u.email.eq(email))
      .first();

    if (userExist && userExist != null) {
      return res
        .status(400)
        .json({ success: false, message: "User already exist try signing in" });
    }

    const usernameExist = await db.orm
      .public!.User!.where((u: any) => u.username.eq(username))
      .first();
    console.log(usernameExist);
    if (usernameExist && usernameExist != null) {
      return res
        .status(400)
        .json({ success: false, message: "Username already taken" });
    }

    const hashedPass = bcrypt.hash(password, SALT_ROUNDS);

    const user = await db.orm.public!.User!.create({
      name,
      username,
      email,
      password: hashedPass,
    });

    const inksync_token = await createToken(user.id);

    if (!inksync_token) {
      return res.status(500).json({
        success: false,
        message: "Unable to create authentication token",
      });
    }

    return res
      .status(200)
      .cookie("inksync_token", inksync_token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "PRODUCTION",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ success: true, message: "User succesfully registered" });
  } catch (error) {
    console.error("An error occured while singinup the user ", error);
    res.status(500).json({
      message: "AN Server Error Occured",
    });
  }
};

export const userInfo = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId as string;

    const userInfo = await db.orm
      .public!.User!.select("username", "email", "name", "id")
      .where({ id: userId })
      .first();

    res.status(200).json({ success: true, payload: { user: userInfo } });
  } catch (error) {
    console.error("an error occured while getting userInfo ", error);
    res
      .status(500)
      .json({ success: false, message: "An Internal server error occured" });
  }
};
