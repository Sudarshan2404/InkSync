import { Router } from "express";
import { signIn, signUp } from "../controllers/auth.controller.js";

const route: Router = Router();

route.post("/signin", signIn);
route.post("/signUp", signUp);

export default route;
