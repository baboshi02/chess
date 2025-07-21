import { DEFAULT_POSITION } from "chess.js";
import { Schema, Document, model } from "mongoose";
export interface GameInterface extends Document {
  player1: string;
  gameId: string;
  createdAt: Date;
  isFinished: boolean;
  isBegun: boolean;
  player2: string | undefined;
  fen: string;
}

const GameSchema = new Schema<GameInterface>({
  player1: { type: String, required: true },
  gameId: { type: String, required: true, immutable: true },
  createdAt: { type: Date, default: new Date(), immutable: true },
  isFinished: { type: Boolean, default: false },
  isBegun: { type: Boolean, default: false },
  player2: { type: String, default: null },
  fen: { type: String, default: DEFAULT_POSITION },
});

export const GameModel = model<GameInterface>("Game", GameSchema);
