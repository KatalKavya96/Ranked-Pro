import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    phone: { type: String, unique: true, sparse: true },
    googleId: { type: String, unique: true, sparse: true },
    email: { type: String, unique: true, sparse: true },
    username: { type: String, unique: true, sparse: true }, // public handle later
    name: String,
    image: String,
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);
