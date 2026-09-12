import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { userSchema } from "@repo/common/types";

export const signIn = (req: Request, res: Response) => {
  const user: {
    id: number;
    name: string;
  } = {
    id: 42,
    name: "sudarshan",
  };

  const token = jwt.sign({ userId: user.id }, JWT_SECRET);

  res.json(token);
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
