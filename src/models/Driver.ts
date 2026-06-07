import mongoose, { Schema, Document } from "mongoose";

export interface IDriver extends Document {
  userId: mongoose.Types.ObjectId;
  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;
  isAvailable: boolean;
  isVerified: boolean;
  currentLocation: { lat: number; lng: number };
  totalEarnings: number;
  completedOrders: number;
  rating: number;
  totalRatings: number;
}

const DriverSchema = new Schema<IDriver>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    vehicleType: {
      type: String,
      enum: ["car", "motorcycle", "bicycle"],
      required: true,
    },
    vehicleNumber: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false },
    currentLocation: { lat: Number, lng: Number },
    totalEarnings: { type: Number, default: 0 },
    completedOrders: { type: Number, default: 0 },
    rating: { type: Number, default: 5 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model<IDriver>("Driver", DriverSchema);
