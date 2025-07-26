import { DEFAULT_POSITION } from "chess.js";
import { Schema, Document, model, UpdateQuery } from "mongoose";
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

export const createGame = async (userId: string, gameId: string) => {
  await GameModel.create({ player1: userId, gameId });
};
export const isInGame = async (userId: string) => {
  const inGame = await GameModel.exists({
    $or: [{ player1: userId }, { player2: userId }],
    isBegun: true,
    isFinished: false,
  });
  return Boolean(inGame);
};
export const getAllGames = async () => {
  return await GameModel.find({});
};
export const getGame = async (gameId: string, options?: string) => {
  const game = await GameModel.findOne({ gameId }, options, { _id: 0 });
  return game;
};
export const getAvailableGames = async (userId: string) => {
  const games = await GameModel.find({
    isFinished: false,
    isBegun: false,
    player1: { $ne: userId },
  });
  return games;
};
export const updateFields = async (
  gameId: string,
  update: UpdateQuery<GameInterface>,
) => {
  await GameModel.updateOne({ gameId }, update);
};
export const getJoinedGames = async (userId: string) => {
  const joinedGames = await GameModel.find({
    $and: [
      { $or: [{ player1: userId }, { player2: userId }] },
      { isBegun: true, isFinished: false },
    ],
  });
  return joinedGames;
};
export const finishGame = async (gameId: string) => {
  await GameModel.updateOne({ gameId }, { isFinished: true });
};

export const GameModel = model<GameInterface>("Game", GameSchema);
