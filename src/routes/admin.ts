import { Router } from "express";
import {
  getDashboardStats,
  getPendingRestaurants,
  getUnverifiedDrivers,
  verifyDriver,
} from "../controllers/adminController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

router.use(protect, authorize("admin"));
router.get("/stats", getDashboardStats);
router.get("/pending-restaurants", getPendingRestaurants);
router.get("/unverified-drivers", getUnverifiedDrivers);
router.put("/drivers/:id/verify", verifyDriver);

export default router;
