import mongoose, { Schema, Document } from "mongoose";

export interface IGroceryProduct extends Document {
  storeId: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  unit: string;
  isAvailable: boolean;
  approved: boolean;
}

const GroceryProductSchema = new Schema<IGroceryProduct>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "GroceryStore",
      required: true,
    },
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    image: { type: String, default: "" },
    category: { type: String, required: true },
    unit: { type: String, default: "piece" },
    isAvailable: { type: Boolean, default: true },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model<IGroceryProduct>(
  "GroceryProduct",
  GroceryProductSchema,
);
