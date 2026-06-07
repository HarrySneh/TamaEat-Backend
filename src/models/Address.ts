import mongoose, { Schema, Document } from "mongoose";

export interface IAddress extends Document {
  userId: mongoose.Types.ObjectId;
  label: string;
  address: string;
  city: string;
  coordinates?: { lat: number; lng: number };
  isDefault: boolean;
}

const AddressSchema = new Schema<IAddress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    label: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    coordinates: { lat: Number, lng: Number },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model<IAddress>("Address", AddressSchema);
