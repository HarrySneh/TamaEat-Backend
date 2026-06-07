import { Router } from "express";
import {
  getDashboardStats,
  getPendingRestaurants,
  getUnverifiedDrivers,
  verifyDriver,
  getAllUsers,
  getAllRestaurants,
  getAllGroceryStores,
  getAllDrivers,
  getPendingMenuItems,
  getPendingGroceryProducts,
  approveMenuItem,
  approveGroceryProduct,
} from "../controllers/adminController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.use(protect, authorize("admin"));

// Stats and pending
router.get("/stats", getDashboardStats);
router.get("/pending-restaurants", getPendingRestaurants);
router.get("/unverified-drivers", getUnverifiedDrivers);
router.put("/drivers/:id/verify", verifyDriver);

// All listings
router.get("/users", getAllUsers);
router.get("/all-restaurants", getAllRestaurants);
router.get("/all-grocery-stores", getAllGroceryStores);
router.get("/all-drivers", getAllDrivers);

// Pending items approval
router.get("/pending-menu-items", getPendingMenuItems);
router.get("/pending-grocery-products", getPendingGroceryProducts);
router.put("/menu-items/:id/approve", approveMenuItem);
router.put("/grocery-products/:id/approve", approveGroceryProduct);

export default router;
