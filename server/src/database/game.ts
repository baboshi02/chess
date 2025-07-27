import { UpdateQuery } from "mongoose";
import { GameModel } from "../models/game";
import { GameInterface } from "../interfaces/game";

export const createGame = async (
  userId: string,
  gameId: Partial<GameInterface>,
) => {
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
  const game = await GameModel.findOne({ gameId }, options);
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
