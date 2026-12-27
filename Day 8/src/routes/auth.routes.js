import { Router } from "express";
import { registerController } from "../controller/auth.controllers.js";

const authRoutes = Router()

authRoutes.post("/register", registerController);

export default authRoutes;