import { type Request, type Response } from "express";
import { getGame, updateFields } from "../services/game.services";
import { Chess } from "chess.js";
import {
  BaseApiError,
  GameNotFoundError,
  GameOverError,
  InvalidBodyError,
  InvalidRequestParameter,
} from "../errors/ApiErrors";

const moveController = async (req: Request, res: Response) => {
  try {
    if (!req.params) throw new InvalidRequestParameter();
    if (!req.body) throw new InvalidBodyError("Provid {move:'move'} in body");
    if (!req.body.move)
      throw new InvalidBodyError("Provid {move:'move'} in body");
    const { gameId } = req.params;
    const { move } = req.body;
    const io = req.app.get("io");
    const gameFound = await getGame(gameId);
    if (!gameFound) throw new GameNotFoundError();
    const game = new Chess(gameFound.fen);
    if (game.isGameOver()) throw new GameOverError();
    game.move(move);
    const fen = game.fen();
    io.emit("move", fen);
    await updateFields(gameId, { $set: { fen } });
    if (game.isGameOver()) {
      io.emit("game_over");
      await gameFound.updateOne({ $set: { isFinished: true } });
      res.status(200).json({ message: "Game over" });
      return;
    }
    res.status(200).json({ message: "move successfull" });
  } catch (error: any) {
    if (error instanceof BaseApiError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }
    if ((error?.message as string).match(/Invalid move/)) {
      res.status(400).json({ message: "Invalid move sent" });
      return;
    }
    console.error(error);
    res.status(400).json({ message: "Unknown error occured" });
  }
};

export default moveController;
