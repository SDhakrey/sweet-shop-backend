import { Router } from "express";
import {
  addSweet,
  getAllSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from "../controllers/sweet.controller";
import { authenticate } from "../middleware/auth.middleware";
import { isAdmin } from "../middleware/admin.middleware";

const router = Router();

// ✅ PUBLIC ROUTES
router.get("/", getAllSweets);
router.get("/search", searchSweets);
router.post("/:id/purchase", purchaseSweet);

// 🔐 PROTECTED ROUTES
router.post("/", authenticate, isAdmin, addSweet);
router.put("/:id", authenticate, isAdmin, updateSweet);
router.delete("/:id", authenticate, isAdmin, deleteSweet);
router.post("/:id/restock", authenticate, isAdmin, restockSweet);

export default router;
