import { Request, Response } from "express";
import GroceryStore from "../models/GroceryStore";
import { AuthRequest } from "../middleware/auth";

export const getStores = async (req: Request, res: Response): Promise<void> => {
  try {
    const { city } = req.query;
    const query: any = { approved: true };
    if (city) query.city = city;
    const stores = await GroceryStore.find(query).sort({ rating: -1 });
    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getStoreById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const store = await GroceryStore.findById(req.params.id);
    if (!store) {
      res.status(404).json({ message: "Store not found" });
      return;
    }
    res.json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const createStore = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const store = await GroceryStore.create({
      ...req.body,
      ownerId: req.userId,
      approved: false,
    });
    res.status(201).json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const approveStore = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const store = await GroceryStore.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true },
    );
    if (!store) {
      res.status(404).json({ message: "Store not found" });
      return;
    }
    res.json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
