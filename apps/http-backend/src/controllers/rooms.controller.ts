import { Request, Response } from "express";
import { room } from "@repo/database";
import { generateSlug } from "../services/roomSlug.service.js";
import { AuthenticatedRequest } from "@repo/common/types";

export const createroom = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name } = req.body;

    if (typeof name != "string") {
      return res.status(400).json({
        success: false,
        message: "Name cannot be anything other than string",
      });
    }

    const slug = generateSlug();
    const id = req.userId;

    const rooms = await room!.create({
      name,
      slug,
      adminId: id,
    });

    return res.status(200).json({
      success: false,
      message: "Room created successfully",
      payload: {
        roomId: rooms.id,
        roomSlug: rooms.slug,
      },
    });
  } catch (error) {
    console.error("an error occured while creating a room", error);
    res.status(500).json({ success: false });
  }
};
