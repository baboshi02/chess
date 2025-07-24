import { type Request, type Response } from "express";
import { getGame } from "../models/game";
import { Chess } from "chess.js";

const moveController = async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { move } = req.body;
    const io = req.app.get("io");
    const gameFound = await getGame(gameId);
    if (!gameFound) {
      res.status(400).json({ message: "game not found" });
      return;
    }
    const game = new Chess(gameFound.fen);
    if (game.isGameOver()) {
      res.status(400).json({ message: "game over" });
      return;
    }
    game.move(move);
    const fen = game.fen();
    await gameFound.updateOne({ $set: { fen } });
    res.status(200).json({ message: "move successfull" });
    io.emit("move", fen);
    if (game.isGameOver()) {
      io.emit("game_over");
      await gameFound.updateOne({ $set: { isFinished: true } });
    }
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "invalid move" });
  }
};

export default moveController;
