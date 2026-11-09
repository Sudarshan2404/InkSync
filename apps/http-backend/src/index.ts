import express, { urlencoded } from "express";
import AuthRoutes from "./routes/auth.route.js";
import RoomRoutes from "./routes/rooms.route.js";
import ChatRoutes from "./routes/chats.route.js";
import bodyparser from "body-parser";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(bodyparser.urlencoded({ extended: true }));

app.use("/api/auth", AuthRoutes);
app.use("/api/rooms", RoomRoutes);
app.use("/api/chat", ChatRoutes);

app.listen(3000);
