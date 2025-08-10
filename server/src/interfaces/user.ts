import { Document, Types } from "mongoose";
export interface UserInterface extends Document {
  _id: Types.ObjectId;
  username: string;
  password: string;
  email: string;
  createdAt: string;
}
