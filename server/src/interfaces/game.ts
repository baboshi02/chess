import { Document, Schema } from "mongoose";
enum Status {
  Pending = "pending",
  InProgress = "in_progress",
  WhiteWins = "white_wins",
  BlackWins = "black_wins",
  Draw = "draw",
}
export interface GameInterface extends Document {
  player1: Schema.Types.ObjectId;
  player2?: Schema.Types.ObjectId;
  playerTurn: "white" | "black";
  playerWhite?: Schema.Types.ObjectId;
  playerBlack?: Schema.Types.ObjectId;
  status: Status;
  fen: string;
  createdAt?: Date;
  UpdatedAt?: Date;
}
