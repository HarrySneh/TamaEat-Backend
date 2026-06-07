import { Router } from "express";
import {
  registerDriver,
  getDriverProfile,
  getAvailableOrders,
  acceptOrder,
  updateOrderStatus,
  updateLocation,
  toggleAvailability,
  getDriverOrders,
} from "../controllers/driverController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.post("/register", protect, registerDriver);
router.get("/profile", protect, authorize("driver"), getDriverProfile);
router.get(
  "/available-orders",
  protect,
  authorize("driver"),
  getAvailableOrders,
);
router.post(
  "/orders/:orderId/accept",
  protect,
  authorize("driver"),
  acceptOrder,
);
router.put(
  "/orders/:orderId/status",
  protect,
  authorize("driver"),
  updateOrderStatus,
);
router.put("/location", protect, authorize("driver"), updateLocation);
router.put(
  "/toggle-availability",
  protect,
  authorize("driver"),
  toggleAvailability,
);
router.get("/my-orders", protect, authorize("driver"), getDriverOrders);

export default router;
