import { Router } from "express";
import { signIn, signUp, userInfo } from "../controllers/auth.controller.js";
import { middleware } from "../Middlewares/middleware.js";

const route: Router = Router();

route.post("/signin", signIn);
route.post("/signUp", signUp);
route.get("/userInfo", middleware, userInfo);

export default route;
