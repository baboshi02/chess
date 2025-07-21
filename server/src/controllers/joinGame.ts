import { Request, Response } from "express";
import {
  GameInterface,
  GameModel,
  getGame,
  updateFields,
} from "../models/game";

const joinGameController = async (req: Request, res: Response) => {
  const { gameId } = req.params;
  const { userId } = req as any;
  if (!gameId) {
    res.status(400).json({ message: "Supply valid id in the json body" });
    return;
  }
  const game = await getGame(gameId);
  if (!game) {
    res.status(404).json({ message: "Game not found" });
    return;
  }
  await updateFields(gameId, { player2: userId, isBegun: true });
  res.status(200).json({ message: "You joined game with id: " + gameId });
};

export default joinGameController;
