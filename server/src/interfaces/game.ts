import { Document, Schema, Types } from "mongoose";

export enum Status {
  Pending = "pending",
  InProgress = "in_progress",
  Finished = "finished",
}
export enum Result {
  WhiteWon = "white_won",
  BlackWon = "black_won",
  Draw = "draw",
}

export interface GameInterface extends Document {
  _id: Types.ObjectId;
  player1: Types.ObjectId;
  player2: Types.ObjectId;
  playerTurn: Types.ObjectId;
  playerWhite: Types.ObjectId;
  playerBlack: Types.ObjectId;
  status: Status;
  result: Result | null;
  fen: string;
  moves: [string];
  createdAt?: Date;
  updatedAt?: Date;
}
