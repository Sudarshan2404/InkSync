import { Request, Response } from "express";

export const room = async (req: Request, res: Response) => {
  res.json({
    roomId: 123,
  });
};
