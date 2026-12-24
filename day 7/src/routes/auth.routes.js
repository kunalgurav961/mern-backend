import { Router } from "express";
import { loginController, refreshAccessToken, registerController } from "../controllers/auth.controllers.js";
import { isLoggedIn } from "../middlewares/auth.middlewares.js";

const authRotuer = Router()

authRotuer.post('/register', registerController)
authRotuer.post('/me', isLoggedIn, loginController)
authRotuer.post('/refresh', isLoggedIn, refreshAccessToken)

export default authRotuer