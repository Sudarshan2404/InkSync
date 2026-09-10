import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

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

export const signUp = (req: Request, res: Response) => {
  res.send("hello World");
};
