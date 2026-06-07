import { Response } from "express";
import Address from "../models/Address";
import PaymentMethod from "../models/PaymentMethod";
import { AuthRequest } from "../middleware/auth";

// ---------- Addresses ----------
export const getAddresses = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const addresses = await Address.find({ userId: req.userId });
  res.json(addresses);
};

export const addAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const address = await Address.create({ ...req.body, userId: req.userId });
  res.status(201).json(address);
};

export const updateAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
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
};

export const deleteAddress = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const address = await Address.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });
  if (!address) {
    res.status(404).json({ message: "Address not found" });
    return;
  }
  res.json({ message: "Deleted" });
};

// ---------- Payment Methods ----------
export const getPaymentMethods = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const methods = await PaymentMethod.find({ userId: req.userId });
  res.json(methods);
};

export const addPaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const method = await PaymentMethod.create({
    ...req.body,
    userId: req.userId,
  });
  res.status(201).json(method);
};

export const updatePaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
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
};

export const deletePaymentMethod = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const method = await PaymentMethod.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });
  if (!method) {
    res.status(404).json({ message: "Payment method not found" });
    return;
  }
  res.json({ message: "Deleted" });
};
