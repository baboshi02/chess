import { Document } from "mongoose";
export interface GameInterface extends Document {
  player1: string;
  player2: string | undefined;
  createdAt: Date;
  isActive: boolean;
  fen: string;
}
