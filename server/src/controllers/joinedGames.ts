import { type Request, type Response } from "express";
import { getJoinedGames } from "../models/game";

const joinedGames = async (req: Request, res: Response) => {
  const { userId } = req as any;
  const joinedGames = await getJoinedGames(userId);
  if (Object.keys(joinedGames).length === 0) {
    res.status(200).json([]);
  }
  res.status(200).json(joinedGames);
};

export default joinedGames;
