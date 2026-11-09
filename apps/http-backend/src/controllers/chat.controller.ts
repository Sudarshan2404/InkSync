import { Request, Response } from "express";
import { chat } from "@repo/database";
import { room } from "@repo/database";
import { AuthenticatedRequest } from "@repo/common/types";

export const getchat = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const id = req.userId;
    if (!id)
      return res
        .status(400)
        .json({ success: false, message: "User not authenticated" });

    const { roomId } = req.params;

    console.log(roomId);

    if (!roomId) {
      return res
        .status(400)
        .json({ success: false, message: "RoomId required" });
    }

    const rooms = await room!
      .where({
        id: roomId,
      })
      .first();

    if (!rooms)
      return res
        .status(400)
        .json({ success: false, message: "Room dont exist" });

    const chats = await chat!
      .where({ userId: id, roomId })
      .orderBy((u) => u.id.desc())
      .limit(50)
      .all();

    if (!chats) {
      return res
        .status(200)
        .json({ success: true, message: "No messages found for this chat" });
    }

    return res.status(200).json({
      success: true,
      message: "Chats found successfully",
      payload: {
        chats,
      },
    });
  } catch (error) {
    console.error("An error occured while loading chat ", error);
    return res
      .status(500)
      .json({ success: false, message: "Intern server Error" });
  }
};
