import { Router } from "express";
import {
  initPayment,
  verifyPaymentWebhook,
} from "../controllers/paymentController";
import { protect } from "../middleware/auth";

const router = Router();

router.post("/initiate/:orderId", protect, initPayment);
router.get("/verify", verifyPaymentWebhook);

export default router;
