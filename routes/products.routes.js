import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { authenticateJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/create", authenticateJWT, createProduct);
router.delete("/:id", authenticateJWT, deleteProduct);

export default router;
