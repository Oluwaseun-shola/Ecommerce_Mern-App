import express from "express";
import { getSalesAnalytics } from "../controllers/analytics.controllers.js";
import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, getSalesAnalytics);

export default router;