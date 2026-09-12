import express, { urlencoded } from "express";
import AuthRoutes from "./routes/auth.route.js";
import RoomRoutes from "./routes/rooms.route.js";
import bodyparser from "body-parser";

const app = express();

app.use(express.json());
app.use(bodyparser.urlencoded({ extended: true }));

app.use("/api/auth", AuthRoutes);
app.use("/api/rooms", RoomRoutes);

app.listen(3000);
