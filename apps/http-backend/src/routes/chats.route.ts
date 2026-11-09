import { Router } from "express";
import { middleware } from "../Middlewares/middleware.js";
import { getchat } from "../controllers/chat.controller.js";

const route: Router = Router();

route.get("/getchats/:roomId", middleware, getchat);

export default route;
