import { Request, Response } from "express";
import User from "../models/User";
import Restaurant from "../models/Restaurant";
import Order from "../models/Order";
import Driver from "../models/Driver";
import GroceryStore from "../models/GroceryStore";
import MenuItem from "../models/MenuItem";
import GroceryProduct from "../models/GroceryProduct";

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
      .populate("customerId", "name")
      .populate("restaurantId", "name");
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
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllUsers = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const users = await User.find().select("-password").sort("-createdAt");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllRestaurants = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const restaurants = await Restaurant.find().populate(
      "ownerId",
      "name email",
    );
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllGroceryStores = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const stores = await GroceryStore.find().populate("ownerId", "name email");
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllDrivers = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const drivers = await Driver.find().populate("userId", "name email phone");
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getPendingMenuItems = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const items = await MenuItem.find({ approved: false }).populate(
      "restaurantId",
      "name",
    );
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getPendingGroceryProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const products = await GroceryProduct.find({ approved: false }).populate(
      "storeId",
      "name",
    );
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const approveMenuItem = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true },
    );
    if (!item) {
      res.status(404).json({ message: "Item not found" });
      return;
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const approveGroceryProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const product = await GroceryProduct.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true },
    );
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
