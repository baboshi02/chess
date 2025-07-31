import { DEFAULT_POSITION } from "chess.js";
import { Schema, model, Types } from "mongoose";
import { GameInterface, Status } from "../interfaces/game";
import { UserModel } from "./user";

const GameSchema = new Schema<GameInterface>(
  {
    player1: { type: Types.ObjectId, ref: UserModel, required: true },
    player2: { type: Types.ObjectId, ref: UserModel },
    playerTurn: { type: Types.ObjectId, ref: UserModel },
    status: {
      type: String,
      enum: Object.values(Status),
      default: Status.Pending,
    },
    moves: { type: [String] },
    fen: { type: String, default: DEFAULT_POSITION },
  },
  { timestamps: true },
);

export const GameModel = model<GameInterface>("Game", GameSchema);
