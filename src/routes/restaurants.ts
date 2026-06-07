import { Router } from "express";
import {
  getRestaurants,
  getRestaurantById,
  getRestaurantMenu,
  createRestaurant,
  updateRestaurant,
  addMenuItem,
  updateMenuItem,
  approveRestaurant,
} from "../controllers/restaurantController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);
router.get("/:id/menu", getRestaurantMenu);
router.post("/", protect, authorize("owner"), createRestaurant);
router.put("/:id", protect, authorize("owner"), updateRestaurant);
router.post("/:id/menu", protect, authorize("owner"), addMenuItem);
router.put("/:id/menu/:menuId", protect, authorize("owner"), updateMenuItem);
router.put("/:id/approve", protect, authorize("admin"), approveRestaurant);

export default router;
