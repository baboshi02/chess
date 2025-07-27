import { DEFAULT_POSITION } from "chess.js";
import { Schema, model } from "mongoose";
import { GameInterface } from "../interfaces/game";

const GameSchema = new Schema<GameInterface>({
  player1: { type: String, required: true },
  createdAt: { type: Date, default: new Date(), immutable: true },
  isActive: { type: Boolean, default: false },
  player2: { type: String, default: null },
  fen: { type: String, default: DEFAULT_POSITION },
});

export const GameModel = model<GameInterface>("Game", GameSchema);
