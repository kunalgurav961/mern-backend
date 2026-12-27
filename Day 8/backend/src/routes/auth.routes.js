import { Router } from "express";
import { refreshController, registerController, verifyUser } from "../controller/auth.controllers.js";

const authRoutes = Router()

authRoutes.post("/register", registerController);
authRoutes.get("/me", verifyUser)
authRoutes.post("/refresh", refreshController)

export default authRoutes;