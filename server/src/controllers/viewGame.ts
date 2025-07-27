import { Request, Response } from "express";
import { getAllGames, getAvailableGames } from "../database/game";

export const availableGamesController = async (req: Request, res: Response) => {
  const { userId } = req as any;
  const games = await getAvailableGames(userId);
  res.status(200).json(games);
};

export const allGamesController = async (req: Request, res: Response) => {
  const games = await getAllGames();
  res.status(200).json(games);
};
