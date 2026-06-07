import { Response } from "express";
import Driver from "../models/Driver";
import Order from "../models/Order";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth";

export const registerDriver = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { vehicleType, vehicleNumber, licenseNumber } = req.body;
    const existing = await Driver.findOne({ userId: req.userId });
    if (existing) {
      res.status(400).json({ message: "Already a driver" });
      return;
    }
    const driver = await Driver.create({
      userId: req.userId,
      vehicleType,
      vehicleNumber,
      licenseNumber,
    });
    await User.findByIdAndUpdate(req.userId, { role: "driver" });
    res.status(201).json(driver);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getDriverProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const driver = await Driver.findOne({ userId: req.userId }).populate(
      "userId",
      "name email phone avatar",
    );
    if (!driver) {
      res.status(404).json({ message: "Driver not found" });
      return;
    }
    res.json(driver);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAvailableOrders = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const orders = await Order.find({
      status: "ready_for_pickup",
      driverId: { $exists: false },
    }).populate("restaurantId", "name address location deliveryFee");
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const acceptOrder = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const driver = await Driver.findOne({ userId: req.userId });
    if (!driver || !driver.isVerified) {
      res.status(403).json({ message: "Driver not verified" });
      return;
    }
    const order = await Order.findById(req.params.orderId);
    if (!order || order.status !== "ready_for_pickup" || order.driverId) {
      res.status(400).json({ message: "Order not available" });
      return;
    }
    order.driverId = driver._id;
    order.status = "assigned";
    await order.save();
    driver.isAvailable = false;
    await driver.save();
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateOrderStatus = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { status } = req.body;
    const driver = await Driver.findOne({ userId: req.userId });
    if (!driver) {
      res.status(403).json({ message: "Not a driver" });
      return;
    }
    const order = await Order.findById(req.params.orderId);
    if (!order || order.driverId?.toString() !== driver._id.toString()) {
      res.status(403).json({ message: "Not assigned to this order" });
      return;
    }
    if (status === "picked_up") {
      order.status = "picked_up";
    } else if (status === "delivered") {
      order.status = "delivered";
      order.deliveredAt = new Date();
      driver.totalEarnings += order.deliveryFee;
      driver.completedOrders++;
      driver.isAvailable = true;
      await driver.save();
    } else {
      res.status(400).json({ message: "Invalid status" });
      return;
    }
    await order.save();
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateLocation = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { lat, lng } = req.body;
    const driver = await Driver.findOneAndUpdate(
      { userId: req.userId },
      { currentLocation: { lat, lng } },
      { new: true },
    );
    if (!driver) {
      res.status(404).json({ message: "Driver not found" });
      return;
    }
    res.json({ message: "Location updated", location: driver.currentLocation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const toggleAvailability = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const driver = await Driver.findOne({ userId: req.userId });
    if (!driver) {
      res.status(404).json({ message: "Driver not found" });
      return;
    }
    driver.isAvailable = !driver.isAvailable;
    await driver.save();
    res.json({ isAvailable: driver.isAvailable });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getDriverOrders = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const driver = await Driver.findOne({ userId: req.userId });
    if (!driver) {
      res.status(404).json({ message: "Driver not found" });
      return;
    }
    const orders = await Order.find({ driverId: driver._id })
      .populate("restaurantId", "name address")
      .populate("customerId", "name phone")
      .sort("-createdAt");
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
