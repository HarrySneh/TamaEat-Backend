import { Router } from "express";
import {
  getRestaurants,
  getRestaurantById,
  getRestaurantMenu,
  approveRestaurant,
  addMenuItem,
  approveMenuItem,
  adminCreateRestaurant, // <-- new
  getOwnerRestaurant, // <-- new
} from "../controllers/restaurantController";
import { protect, authorize } from "../middleware/auth";
import { upload } from "../config/multer";

const router = Router();

// Public routes
router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);
router.get("/:id/menu", getRestaurantMenu);

// Admin only
router.put("/:id/approve", protect, authorize("admin"), approveRestaurant);
router.post(
  "/admin/create",
  protect,
  authorize("admin"),
  adminCreateRestaurant,
); // <-- new

// Owner routes
router.get(
  "/owner/restaurant",
  protect,
  authorize("owner"),
  getOwnerRestaurant,
); // <-- new
router.post("/:id/menu", protect, authorize("owner"), addMenuItem);
router.put(
  "/menu/:menuId/approve",
  protect,
  authorize("admin"),
  approveMenuItem,
);

export default router;
