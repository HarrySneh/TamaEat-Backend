import { Request, Response } from "express";
import User from "../models/User";
import Restaurant from "../models/Restaurant";
import Order from "../models/Order";
import Driver from "../models/Driver";

export const getDashboardStats = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalRevenueAgg = await Order.aggregate([
      { $match: { paymentStatus: "paid", status: "delivered" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]);
    const recentOrders = await Order.find()
      .sort("-createdAt")
      .limit(5)
      .populate("customerId", "name");
    const pendingRestaurants = await Restaurant.countDocuments({
      approved: false,
    });
    const unverifiedDrivers = await Driver.countDocuments({
      isVerified: false,
    });
    res.json({
      totalUsers,
      totalOrders,
      totalRevenue: totalRevenueAgg[0]?.total || 0,
      recentOrders,
      pendingRestaurants,
      unverifiedDrivers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getPendingRestaurants = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const restaurants = await Restaurant.find({ approved: false }).populate(
      "ownerId",
      "name email",
    );
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUnverifiedDrivers = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const drivers = await Driver.find({ isVerified: false }).populate(
      "userId",
      "name email phone",
    );
    res.json(drivers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyDriver = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true },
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
