import { type Request, type Response } from "express";
import { GameModel, getJoinedGames } from "../models/game";

const joinedGames = async (req: Request, res: Response) => {
  const { userId } = req as any;
  const joinedGames = await getJoinedGames(userId);
  res.status(200).json(joinedGames);
};

export default joinedGames;
