import { Schema, Document, model } from "mongoose";
const defaultFEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
export interface GameInterface extends Document {
  player1: string;
  gameId: string;
  createdAt: Date;
  isFinished: boolean;
  isBegun: boolean;
  player2: string | undefined;
  FEN: string;
}

const GameSchema = new Schema<GameInterface>({
  player1: { type: String, required: true },
  gameId: { type: String, required: true, immutable: true },
  createdAt: { type: Date, default: new Date(), immutable: true },
  isFinished: { type: Boolean, default: false },
  isBegun: { type: Boolean, default: false },
  player2: { type: String, default: null },
  FEN: { type: String, default: defaultFEN },
});

export const GameModel = model<GameInterface>("Game", GameSchema);
