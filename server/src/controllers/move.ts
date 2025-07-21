import { type Request, type Response } from "express";
import { io } from "..";
import { GameModel } from "../models/game";
import { Chess } from "chess.js";

const moveController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { move } = req.body;
    const gameFound = await GameModel.findOne({ gameId: id });
    if (!gameFound) {
      res.status(400).json({ message: "game not found" });
      return;
    }
    const game = new Chess(gameFound.fen);
    game.move(move);
    const fen = game.fen();
    await gameFound.updateOne({ $set: { fen } });
    res.status(200).json({ message: "move successfull" });
    io.emit("move", { move, fen });
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "invalid move" });
  }
};

export default moveController;
