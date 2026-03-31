import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getFeaturedProducts,
  getProductsByCategory,
  getRecommendedProducts,
  updateFeaturedStatus,
} from "../controllers/product.controllers.js";

import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// Create a new product
router.post("/", protectRoute, adminRoute, createProduct);

// Delete a product by ID
router.delete("/:id", protectRoute, adminRoute, deleteProduct);

// Get featured products
router.get("/featured", getFeaturedProducts);

// Get recommended products
router.get("/recommendations", getRecommendedProducts);

// Get products by category
router.get("/category/:category", getProductsByCategory);

// Get all products
router.get("/", protectRoute, adminRoute, getAllProducts);

// Update Featured Status of a Product
router.put("/:id", protectRoute, adminRoute, updateFeaturedStatus);

export default router;
