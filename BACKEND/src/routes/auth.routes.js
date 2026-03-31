import express from "express";
const router = express.Router();
import { protectRoute } from "../middleware/auth.middleware.js";


import { logIn, logOut, signUp, refreshToken, getProfile } from "../controllers/auth.controllers.js";

router.post("/signup", signUp);

router.post("/login", logIn);

router.post("/logout", logOut);

router.post("/refresh-token", refreshToken);

router.get("/profile", protectRoute, getProfile); 

export default router;


