import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { createGame, isInGame } from "../database/game";

class PlayerInGameError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
const createGameController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const gameId = uuidv4();
    const inGame = await isInGame(userId);
    if (inGame) {
      throw new PlayerInGameError();
    }
    await createGame(userId, gameId);
    res.status(201).json({ gameId });
  } catch (e) {
    if (e instanceof PlayerInGameError) {
      res.status(409).json({ message: "User is already in game" });
      return;
    }
    res.status(400).json({ message: e });
  }
};

export default createGameController;
