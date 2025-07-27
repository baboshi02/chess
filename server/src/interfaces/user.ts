import { Document } from "mongoose";
export interface UserInterface extends Document {
  userName: string;
  password: string;
  email: string;
  createdAt: string;
}
