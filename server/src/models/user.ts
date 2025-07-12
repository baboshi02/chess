import { Schema, model, Document } from "mongoose";

export interface UserInterface extends Document {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  createdAt: Date;
}

const UserSchema = new Schema<UserInterface>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  password: { type: String, required: true },
  createdAt: { type: Date, required: true, default: Date.now() },
  email: { type: String, required: true },
});

export const UserModel = model<UserInterface>("User", UserSchema);
