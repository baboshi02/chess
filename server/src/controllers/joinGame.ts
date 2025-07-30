import { Request, Response } from "express";
import { getGame, updateFields, isInGame } from "../services/game.services";
import {
  BaseApiError,
  GameNotFoundError,
  InvalidRequestParameter,
  UserAlreadyInGameError,
} from "../errors/ApiErrors";

const joinGameController = async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { userId } = req as any;
    if (!gameId) {
      throw new InvalidRequestParameter();
    }
    if (await isInGame(userId)) {
      throw new UserAlreadyInGameError();
    }
    const game = await getGame(gameId);
    if (!game) {
      throw new GameNotFoundError();
    }
    await updateFields(gameId, { player2: userId, isBegun: true });
    res.status(200).json({ message: "You joined game with id: " + gameId });
  } catch (error) {
    if (error instanceof BaseApiError) {
      res.status(error.statusCode).json({ message: error.message });
    } else {
      res.status(400).json({ message: "Unknown error occured" });
      console.error(error);
    }
  }
};

export default joinGameController;
