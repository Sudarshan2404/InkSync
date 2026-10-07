import { Router } from "express";
import { middleware } from "../Middlewares/middleware.js";
import { createroom } from "../controllers/rooms.controller.js";

const route: Router = Router();

route.post("/genroom", middleware, createroom);
export default route;
