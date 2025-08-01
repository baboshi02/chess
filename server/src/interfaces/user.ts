import { Document, Types } from "mongoose";
export interface UserInterface extends Document {
  _id: Types.ObjectId;
  userName: string;
  password: string;
  email: string;
  createdAt: string;
}
