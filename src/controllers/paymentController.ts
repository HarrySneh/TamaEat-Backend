import { Request, Response } from "express";
import Order from "../models/Order";
import { initializePayment, verifyPayment } from "../config/paystack";
import { AuthRequest } from "../middleware/auth";

export const initPayment = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const order = await Order.findById(req.params.orderId).populate(
      "customerId",
      "email",
    );
    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    // Populated customerId now contains email field
    const customer = order.customerId as any;
    const reference = `TAMAEAT-${order._id}-${Date.now()}`;
    const result = await initializePayment(
      customer.email,
      order.totalAmount,
      reference,
    );
    if (result.status) {
      order.paymentReference = result.data.reference;
      await order.save();
      res.json({
        authorization_url: result.data.authorization_url,
        reference: result.data.reference,
      });
    } else {
      res
        .status(400)
        .json({
          message: "Payment initialization failed",
          error: result.message,
        });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyPaymentWebhook = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { reference } = req.query;
    const result = await verifyPayment(reference as string);
    if (result.status && result.data.status === "success") {
      await Order.findOneAndUpdate(
        { paymentReference: reference },
        { paymentStatus: "paid" },
      );
      res.json({ message: "Payment verified" });
    } else {
      res.status(400).json({ message: "Verification failed" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
