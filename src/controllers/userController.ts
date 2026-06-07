import { Response } from "express";
import User from "../models/User";
import Address from "../models/Address";
import PaymentMethod from "../models/PaymentMethod";
import { AuthRequest } from "../middleware/auth";

// Avatar upload (existing)
export const uploadAvatar = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const file = (req as any).file;
    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }
    const user = await User.findByIdAndUpdate(
      req.userId,
      { avatar: `/uploads/avatars/${file.filename}` },
      { new: true },
    );
    res.json({ avatar: user?.avatar });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ========== ADDRESSES ==========
export const getAddresses = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const addresses = await Address.find({ userId: req.userId });
    res.json(addresses);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const address = await Address.create({ ...req.body, userId: req.userId });
    res.status(201).json(address);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const address = await Address.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true },
    );
    if (!address) {
      res.status(404).json({ message: "Address not found" });
      return;
    }
    res.json(address);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!address) {
      res.status(404).json({ message: "Address not found" });
      return;
    }
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ========== PAYMENT METHODS ==========
export const getPaymentMethods = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const methods = await PaymentMethod.find({ userId: req.userId });
    res.json(methods);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addPaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const method = await PaymentMethod.create({
      ...req.body,
      userId: req.userId,
    });
    res.status(201).json(method);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updatePaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const method = await PaymentMethod.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true },
    );
    if (!method) {
      res.status(404).json({ message: "Payment method not found" });
      return;
    }
    res.json(method);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deletePaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const method = await PaymentMethod.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!method) {
      res.status(404).json({ message: "Payment method not found" });
      return;
    }
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
