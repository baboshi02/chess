import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { GameModel } from "../models/game";

const createGameController = async (req: Request, res: Response) => {
  try {
    const { userID } = req as any;
    const gameId = uuidv4();
    await GameModel.create({ player1: userID, gameId });
    res.status(201).json({ message: `Game Created with id: ${gameId} ` });
  } catch (e) {
    res.status(400).json({ error: e });
  }
};

export default createGameController;
