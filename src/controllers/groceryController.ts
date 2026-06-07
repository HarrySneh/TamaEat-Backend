import { Request, Response } from "express";
import GroceryStore from "../models/GroceryStore";
import GroceryProduct from "../models/GroceryProduct";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth";

// GET all approved stores (public)
export const getStores = async (req: Request, res: Response): Promise<void> => {
  try {
    const { city } = req.query;
    const query: any = { approved: true };
    if (city) query.city = city;
    const stores = await GroceryStore.find(query).sort({ rating: -1 });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET store by ID (public)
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
    res.status(500).json({ message: "Server error" });
  }
};

// GET products of a store (public, only approved products)
export const getStoreProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const products = await GroceryProduct.find({
      storeId: req.params.id,
      isAvailable: true,
      approved: true,
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin approves a store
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
    res.status(500).json({ message: "Server error" });
  }
};

// Admin creates a store (assigns owner)
export const adminCreateGroceryStore = async (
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
      categories,
      phone,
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
    const store = await GroceryStore.create({
      name,
      description,
      address,
      city,
      deliveryTime,
      deliveryFee,
      categories,
      phone,
      ownerId: owner._id,
      approved: true,
    });
    res.status(201).json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Owner gets their own store
export const getOwnerGroceryStore = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const store = await GroceryStore.findOne({ ownerId: req.userId });
    if (!store) {
      res.status(404).json({ message: "No grocery store assigned" });
      return;
    }
    res.json(store);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Owner adds a product
export const addProduct = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const store = await GroceryStore.findOne({
      _id: req.params.id,
      ownerId: req.userId,
    });
    if (!store) {
      res.status(404).json({ message: "Store not found" });
      return;
    }
    const product = await GroceryProduct.create({
      ...req.body,
      storeId: req.params.id,
      approved: false,
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Owner deletes a product
export const deleteProduct = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const product = await GroceryProduct.findOneAndDelete({
      _id: req.params.productId,
      storeId: req.params.id,
    });
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Owner uploads product image
export const uploadProductImage = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }
    const product = await GroceryProduct.findOneAndUpdate(
      { _id: req.params.productId, storeId: req.params.id },
      { image: `/uploads/products/${file.filename}` },
      { new: true },
    );
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json({ image: product.image });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Owner gets grocery orders (placeholder – implement with actual Order model if needed)
export const getGroceryOrders = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    // If you have a separate order model for groceries, fetch them here.
    // For now, return an empty array.
    res.json([]);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
