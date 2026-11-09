import { WebSocketServer } from "ws";
import { parseCookie } from "cookie";
import { JWT_SECRET } from "@repo/backend-common/config";
import jwt from "jsonwebtoken";
import { room, user, chat } from "@repo/database";

const wss = new WebSocketServer({ port: 8080 });
const users = new Map();
const croom = new Map();

wss.on("connection", async (ws, req) => {
  try {
    const token = parseCookie(req.headers.cookie || "");
    const url = req.url?.toString();

    const queryParam = new URLSearchParams(url?.split("?")[1]);

    if (!token.inksync_token) {
      console.log("no token");
      ws.send("Invalid token");
      ws.close(1008, "not authenticated");
      return;
    }
    const decoded: { userId: string } = jwt.verify(
      token.inksync_token,
      JWT_SECRET,
    ) as { userId: string };

    if (!decoded) {
      ws.send("Invalid token");
      ws.close(1008, "token Invalid");
      return;
    }

    const userDetails = await user?.where({ id: decoded.userId }).first();

    if (!userDetails) {
      return ws.send("user not found login to continue");
    }

    users.set(decoded.userId, { ws: [ws], rooms: [] });

    ws.on("close", (event) => {
      console.log(event);
    });

    ws.on("message", async (data) => {
      let parsedData;
      try {
        parsedData = JSON.parse(data.toString());
      } catch (err) {
        ws.send("Invalid Json Format");
        return;
      }

      if (!parsedData) {
        ws.send("something went wrong");
        return;
      }

      if (parsedData.type === "join_room") {
        try {
          const cuser = users.get(decoded.userId);
          const roomId = parsedData.roomId;
          const roomExist = croom.get(roomId);
          if (!roomExist) {
            const getrooms = await room?.where({ id: roomId }).first();

            if (!getrooms) {
              return ws.send("Invalid roomId");
            }
            croom.set(roomId, { users: [] });
          }

          cuser.rooms.push(parsedData.roomId);
          croom.get(roomId)?.users.push(ws);

          const joined_room = croom.get(roomId);
          for (const client of joined_room.users) {
            if (client != ws) {
              client.send(userDetails.username + " has joined the room");
            }
          }
          return ws.send("joined room successfully");
        } catch (error) {
          console.error("An error occured while joining a room ", error);
          return ws.send("An error occured while joining a room");
        }
      }
      if (parsedData.type === "leave_room") {
        try {
          const cuser = Array.from(users.values()).find((x) => x.ws === ws);
          const roomId = parsedData.roomId;
          const roomExist = croom.get(roomId);

          if (!roomExist || !cuser.room.includes(roomId)) {
            return ws.send(
              "user not allowed for this action or room doesn't exist",
            );
          }

          croom.get(roomId)?.users.remove(ws);
          cuser.rooms.remove(roomId);

          if (croom.get(roomId)?.users.length() <= 0) {
            return croom.delete(roomId);
          }
        } catch (error) {
          console.error("An error occured while joining a room ", error);
          return ws.send("An error occured while leaving a room");
        }
      }

      if (parsedData.type == "send_message") {
        try {
          const message = parsedData.payload.message;
          const roomId = parsedData.roomId;

          if (!roomId) {
            return ws.send("RoomId is required");
          }

          let joined_room = croom.get(roomId);

          if (!joined_room) {
            return ws.send("Room does not exist");
          }

          const userInRoom = users.get(decoded.userId);
          if (!userInRoom || !userInRoom.rooms.includes(roomId)) {
            return ws.send("user not allowed to send messages");
          }

          const broadcastingMessage = JSON.stringify({
            from: {
              type: "System",
              username: userDetails.username,
            },
            payload: {
              message,
              roomId,
            },
          });

          for (const client of joined_room.users) {
            if (client != ws) {
              client.send(broadcastingMessage);
            }
          }

          const msg = chat?.create({ message, userId: decoded.userId, roomId });
          ws.send(
            JSON.stringify({
              status: true,
              message: "Successfully sent the message",
            }),
          );
        } catch (error) {
          console.error("An error occured while joining a room ", error);
          return ws.send(
            JSON.stringify({
              status: false,
              message: "an error occured while sending a message",
            }),
          );
        }
      }
    });
  } catch (err) {
    console.error("in ws ", err);
    ws.send("An error occured");
    ws.close();
    return;
  }
});
