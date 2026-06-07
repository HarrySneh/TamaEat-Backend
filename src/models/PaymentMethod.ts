import mongoose, { Schema, Document } from "mongoose";

export interface IPaymentMethod extends Document {
  userId: mongoose.Types.ObjectId;
  type: "card" | "momo";
  last4?: string;
  phoneNumber?: string;
  isDefault: boolean;
}

const PaymentMethodSchema = new Schema<IPaymentMethod>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["card", "momo"], required: true },
    last4: { type: String, maxlength: 4 },
    phoneNumber: { type: String },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model<IPaymentMethod>(
  "PaymentMethod",
  PaymentMethodSchema,
);
