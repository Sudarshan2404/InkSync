import Express from "express";
import AuthRoutes from "./routes/auth.route.js";
import RoomRoutes from "./routes/rooms.route.js";

const app = Express();

app.use("/api/auth", AuthRoutes);
app.use("/api/rooms");

app.listen(3000);
