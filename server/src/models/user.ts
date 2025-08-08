import { Schema, model } from "mongoose";
import { UserInterface } from "../interfaces/user";

const UserSchema = new Schema<UserInterface>(
  {
    userName: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

export const UserModel = model<UserInterface>("User", UserSchema);
