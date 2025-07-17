import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { GameModel } from "../models/game";

const createGameController = async (req: Request, res: Response) => {
  try {
    const { userID } = req as any;
    const gameId = uuidv4();
    const inGame = await GameModel.findOne({
      $or: [{ player1: userID }, { player2: userID }],
      isBegun: true,
      isFinished: false,
    });
    console.log(inGame);
    // if (inGame) {
    //   res.status(400).json({ message: "Player already in Game" });
    //   return;
    // }
    await GameModel.create({ player1: userID, gameId });
    res.status(201).send(gameId);
  } catch (e) {
    res.status(400).json({ error: e });
  }
};

export default createGameController;
