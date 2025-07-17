import { Request, Response } from "express";
import { GameInterface, GameModel } from "../models/game";

const joinGameController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    res.status(400).json({ message: "Supply valid id in the json body" });
    return;
  }
  const game = await GameModel.findOne({ gameId: id });
  if (!game) {
    res.status(404).json({ message: "Game not found" });
    return;
  }
  const { userID } = req as any;
  game.player2 = userID;
  game.isBegun = true;
  await game.save();
  res.status(200).json({ message: "You joined game with id: " + id });
};

export default joinGameController;
