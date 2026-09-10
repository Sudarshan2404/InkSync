import { Router } from "express";
import { middleware } from "../Middlewares/middleware.js";
import { room } from "../controllers/rooms.controller.js";

const route: Router = Router();

route.post("/join", middleware, room);
export default route;
