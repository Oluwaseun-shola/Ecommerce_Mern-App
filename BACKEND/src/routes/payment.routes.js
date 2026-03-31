import express from "express";
const router = express.Router();

import {
  initializePayment,
  verifyPayment,
  paymentSuccess,
} from "../controllers/paymment.controllers.js";
import { protectRoute } from "../middleware/auth.middleware.js";

router.post("/pay", protectRoute, initializePayment);
router.get("/verify", protectRoute, verifyPayment);
router.get("/payment-success", protectRoute, paymentSuccess);

export default router;
