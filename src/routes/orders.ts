import { Router } from "express";
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  markOrderReady,
  cancelOrder,
} from "../controllers/orderController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.post("/", protect, createOrder);
router.get("/my-orders", protect, getUserOrders);
router.get("/:id", protect, getOrderById);
router.put(
  "/:id/status",
  protect,
  authorize("owner", "admin"),
  updateOrderStatus,
);
router.put("/:id/ready", protect, authorize("owner"), markOrderReady);
router.put("/:id/cancel", protect, cancelOrder);

export default router;
