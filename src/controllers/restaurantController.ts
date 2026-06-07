import { Request, Response } from "express";
import Restaurant from "../models/Restaurant";
import MenuItem from "../models/MenuItem";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth";

export const getRestaurants = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { search, cuisine, city } = req.query;
    let query: any = { approved: true };
    if (search) query.name = { $regex: search, $options: "i" };
    if (cuisine) query.cuisine = { $in: [cuisine] };
    if (city) query.city = city;
    const restaurants = await Restaurant.find(query).sort({ rating: -1 });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getRestaurantById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getRestaurantMenu = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const menu = await MenuItem.find({
      restaurantId: req.params.id,
      isAvailable: true,
      approved: true,
    });
    res.json(menu);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const approveRestaurant = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true },
    );
    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addMenuItem = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      ownerId: req.userId,
    });
    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }
    const menuItem = await MenuItem.create({
      ...req.body,
      restaurantId: req.params.id,
      approved: false,
    });
    res.status(201).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const approveMenuItem = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.menuId,
      { approved: true },
      { new: true },
    );
    if (!menuItem) {
      res.status(404).json({ message: "Menu item not found" });
      return;
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin creates a restaurant and assigns an owner
export const adminCreateRestaurant = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const {
      ownerEmail,
      name,
      description,
      address,
      city,
      deliveryTime,
      deliveryFee,
      cuisine,
      phone,
      email,
    } = req.body;
    const owner = await User.findOne({ email: ownerEmail, role: "owner" });
    if (!owner) {
      res
        .status(404)
        .json({
          message:
            'Owner not found. Ensure the user exists and has role "owner".',
        });
      return;
    }
    const restaurant = await Restaurant.create({
      name,
      description,
      address,
      city,
      deliveryTime,
      deliveryFee,
      cuisine,
      phone,
      email,
      ownerId: owner._id,
      approved: true,
    });
    res.status(201).json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get the restaurant owned by the logged‑in owner
export const getOwnerRestaurant = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.findOne({ ownerId: req.userId });
    if (!restaurant) {
      res.status(404).json({ message: "No restaurant assigned" });
      return;
    }
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
