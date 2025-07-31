import { Request, Response } from "express";
import { createGame, isInGame } from "../services/game.services";

class PlayerInGameError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
const createGameController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const inGame = await isInGame(userId);
    if (inGame) {
      throw new PlayerInGameError();
    }
    const createdGame = await createGame(userId);
    res.status(201).json(createdGame._id);
  } catch (e) {
    if (e instanceof PlayerInGameError) {
      res.status(409).json({ message: "User is already in game" });
      return;
    }
    res.status(400).json({ message: e });
  }
};

export default createGameController;
