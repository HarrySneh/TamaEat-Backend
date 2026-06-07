import { Response } from "express";
import Order from "../models/Order";
import Restaurant from "../models/Restaurant";
import MenuItem from "../models/MenuItem";
import { AuthRequest } from "../middleware/auth";

export const createOrder = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { items, deliveryAddress, paymentMethod, specialInstructions } =
      req.body;
    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const menuItem = await MenuItem.findById(item._id);
      if (!menuItem) {
        res.status(400).json({ message: `Item ${item._id} not found` });
        return;
      }
      subtotal += menuItem.price * item.quantity;
      orderItems.push({
        menuItemId: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: item.quantity,
      });
    }
    const restaurant = await Restaurant.findById(items[0].restaurantId);
    if (!restaurant) {
      res.status(400).json({ message: "Restaurant not found" });
      return;
    }
    const deliveryFee = restaurant.deliveryFee;
    const tax = subtotal * 0.05;
    const totalAmount = subtotal + deliveryFee + tax;
    const order = await Order.create({
      customerId: req.userId,
      restaurantId: restaurant._id,
      items: orderItems,
      subtotal,
      deliveryFee,
      tax,
      totalAmount,
      deliveryAddress: { text: deliveryAddress },
      paymentMethod,
      specialInstructions,
    });
    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserOrders = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const orders = await Order.find({ customerId: req.userId })
      .populate("restaurantId", "name image")
      .sort("-createdAt");
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getOrderById = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customerId", "name phone")
      .populate("restaurantId", "name address")
      .populate("driverId");
    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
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
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const markOrderReady = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    const restaurant = await Restaurant.findById(order.restaurantId);
    if (restaurant?.ownerId.toString() !== req.userId) {
      res.status(403).json({ message: "Not your restaurant" });
      return;
    }
    if (order.status === "preparing") {
      order.status = "ready_for_pickup";
      await order.save();
      res.json(order);
    } else {
      res.status(400).json({ message: "Order cannot be marked ready" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const cancelOrder = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    if (order.customerId.toString() !== req.userId) {
      res.status(403).json({ message: "Not your order" });
      return;
    }
    if (order.status !== "pending" && order.status !== "confirmed") {
      res.status(400).json({ message: "Order cannot be cancelled" });
      return;
    }
    order.status = "cancelled";
    await order.save();
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
