import { Schema, model, models } from "mongoose";

/** Stores hashed OTP with TTL for phone verification */
const OtpSchema = new Schema(
  {
    phone: { type: String, index: true },
    codeHash: String,
    expiresAt: { type: Date, index: true },
    attempts: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// TTL index (Mongo auto-deletes after expiry)
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default models.Otp || model("Otp", OtpSchema);
