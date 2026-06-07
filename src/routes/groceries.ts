import { Router } from "express";
import {
  getStores,
  getStoreById,
  createStore,
  approveStore,
} from "../controllers/groceryController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.get("/", getStores);
router.get("/:id", getStoreById);
router.post("/", protect, authorize("owner"), createStore);
router.put("/:id/approve", protect, authorize("admin"), approveStore);

export default router;
