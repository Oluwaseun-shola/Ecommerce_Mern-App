import express from "express";
import {
  addToCart,
  getCartProducts,
  updateQuantity,
  removeAllFromCart,
} from "../controllers/cart.controllers.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, addToCart);
router.delete("/", protectRoute, removeAllFromCart);
router.put("/:id", protectRoute, updateQuantity);
router.get("/", protectRoute, getCartProducts);

export default router;
