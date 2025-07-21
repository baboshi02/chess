import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { createGame } from "../models/game";

const createGameController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const gameId = uuidv4();
    // const inGame = isInGame(userId);
    // if (inGame) {
    //   res.status(400).json({ message: "Player already in Game" });
    //   return;
    // }
    await createGame(userId, gameId);
    res.status(201).json({ gameId });
  } catch (e) {
    res.status(400).json({ messafe: e });
  }
};

export default createGameController;
