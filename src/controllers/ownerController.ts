import { Response } from "express";
import Restaurant from "../models/Restaurant";
import MenuItem from "../models/MenuItem";
import { AuthRequest } from "../middleware/auth";

export const uploadRestaurantCover = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }
    const restaurant = await Restaurant.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.userId },
      { coverImage: `/uploads/covers/${file.filename}` },
      { new: true },
    );
    if (!restaurant) {
      res.status(404).json({ message: "Restaurant not found" });
      return;
    }
    res.json({ coverImage: restaurant.coverImage });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const uploadMenuItemImage = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }
    const menuItem = await MenuItem.findOneAndUpdate(
      { _id: req.params.menuId, restaurantId: req.params.restaurantId },
      { image: `/uploads/menu/${file.filename}` },
      { new: true },
    );
    if (!menuItem) {
      res.status(404).json({ message: "Menu item not found" });
      return;
    }
    res.json({ image: menuItem.image });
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

export const deleteMenuItem = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const menuItem = await MenuItem.findOneAndDelete({
      _id: req.params.menuId,
      restaurantId: req.params.restaurantId,
    });
    if (!menuItem) {
      res.status(404).json({ message: "Menu item not found" });
      return;
    }
    res.json({ message: "Deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
