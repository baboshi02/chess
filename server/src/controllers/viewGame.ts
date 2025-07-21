import { Request, Response } from "express";
import { GameModel } from "../models/game";

export const showGameController = async (req: Request, res: Response) => {
  const { userID } = req as any;
  const games = await GameModel.find({
    isFinished: false,
    isBegun: false,
    player1: { $ne: userID },
  });
  res.status(200).json(games);
};

export const showAllGameController = async (req: Request, res: Response) => {
  const games = await GameModel.find({});
  res.status(200).json(games);
};
