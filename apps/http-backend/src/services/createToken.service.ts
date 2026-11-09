import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export const createToken = async (id: String) => {
  try {
    const jwtSecret = JWT_SECRET;

    if (!jwtSecret) throw new Error("NO JWT_SECRET MEntioned");

    const token = await jwt.sign({ userId: id }, jwtSecret);

    return token;
  } catch (error) {
    console.error("An error occured while creating a jwt token", error);
  }
};
