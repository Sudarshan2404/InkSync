import jwt from "jsonwebtoken";

export const createToken = async (id: string) => {
  try {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) throw new Error("NO JWT_SECRET MEntioned");

    const token = jwt.sign({ userId: id }, jwtSecret);

    return token;
  } catch (error) {
    console.error("An error occured while creating a jwt token", error);
  }
};
