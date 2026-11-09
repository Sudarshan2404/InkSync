import jwt from "jsonwebtoken";
import type { Response, Request, NextFunction } from "express";
import { JWT_SECRET } from "@repo/backend-common/config";

export function middleware(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies.inksync_token;

    const decoded: { userId: String } = jwt.verify(token, JWT_SECRET) as {
      userId: String;
    };

    if (decoded) {
      (req as any).userId = decoded.userId;
      next();
    } else {
      res.status(403).json({
        message: "Please signIn or signUp",
      });
    }
  } catch (error) {
    console.log("AN error occured in middleware ", error);
    res
      .status(500)
      .json({ success: false, message: "An Internal Server Error Occured" });
  }
}
