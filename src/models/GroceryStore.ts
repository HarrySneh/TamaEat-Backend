import mongoose, { Schema, Document } from "mongoose";

export interface IGroceryStore extends Document {
  name: string;
  description: string;
  image: string;
  coverImage: string;
  address: string;
  location: { lat: number; lng: number };
  city: string;
  deliveryTime: number;
  deliveryFee: number;
  minimumOrder: number;
  rating: number;
  reviewsCount: number;
  ownerId: mongoose.Types.ObjectId;
  approved: boolean;
  isOpen: boolean;
  categories: string[];
  phone: string;
  closingTime: string;
}

const GroceryStoreSchema = new Schema<IGroceryStore>(
  {
    name: { type: String, required: true },
    description: String,
    image: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    address: { type: String, required: true },
    location: { lat: Number, lng: Number },
    city: { type: String, required: true },
    deliveryTime: { type: Number, default: 45 },
    deliveryFee: { type: Number, default: 10 },
    minimumOrder: { type: Number, default: 30 },
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    approved: { type: Boolean, default: false },
    isOpen: { type: Boolean, default: true },
    categories: [String],
    phone: String,
    closingTime: { type: String, default: "20:00" },
  },
  { timestamps: true },
);

export default mongoose.model<IGroceryStore>(
  "GroceryStore",
  GroceryStoreSchema,
);
