import { Request, Response } from "express";
import { GameModel, getAllGames, getAvailableGames } from "../models/game";

export const availableGames = async (req: Request, res: Response) => {
  const { userId } = req as any;
  const games = getAvailableGames(userId);
  res.status(200).json(games);
};

export const allGames = async (req: Request, res: Response) => {
  const games = await getAllGames();
  res.status(200).json(games);
};
