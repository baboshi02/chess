import { type Request, type Response } from "express";
import { io } from "..";
import { GameModel } from "../models/game";
import { Chess } from "chess.js";

const moveController = async (req: Request, res: Response) => {
  try {
    const { move, gameId } = req.body;
    const gameFound = await GameModel.findOne({ gameId });
    if (!gameFound) {
      res.status(400).json({ message: "game not found" });
      return;
    }
    const game = new Chess(gameFound.fen);
    game.move(move);
    if (!move) res.status(400).send("Invalid move");
    await gameFound.updateOne({ $set: { fen: game.fen() } });
    res.status(200).json({ message: "move successfull" });
    io.to(gameId).emit("move", "moved successfully");
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "invalid move" });
  }
};

export default moveController;
