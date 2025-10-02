import { Request, Response } from "express";
import { createGame, isInGame } from "../services/game.services";
import { BaseApiError, UserAlreadyInGameError } from "../errors/ApiErrors";

//TODO: Extract the in game to its own controller
const createGameController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const inGame = await isInGame(userId);
    if (inGame) {
      throw new UserAlreadyInGameError();
    }
    const createdGame = await createGame(userId);
    res.status(201).json(createdGame._id);
  } catch (e) {
    if (e instanceof BaseApiError) {
      res.status(e.statusCode).json({ message: e.message });
      return;
    }
    console.error(e);
    res.status(400).json({ message: "Unknown error occured" });
  }
};

export default createGameController;
