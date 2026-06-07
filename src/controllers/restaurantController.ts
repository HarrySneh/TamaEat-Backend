import { Request, Response } from "express";
import Restaurant from "../models/Restaurant";
import MenuItem from "../models/MenuItem";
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
    console.error(error);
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
    console.error(error);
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
    });
    res.json(menu);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const createRestaurant = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.create({
      ...req.body,
      ownerId: req.userId,
      approved: false,
    });
    res.status(201).json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateRestaurant = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const restaurant = await Restaurant.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.userId },
      req.body,
      { new: true },
    );
    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }
    res.json(restaurant);
  } catch (error) {
    console.error(error);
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
    });
    res.status(201).json(menuItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateMenuItem = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.menuId,
      req.body,
      { new: true },
    );
    if (!menuItem) {
      res.status(404).json({ message: "Menu item not found" });
      return;
    }
    res.json(menuItem);
  } catch (error) {
    console.error(error);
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
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
