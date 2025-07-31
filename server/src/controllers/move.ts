import { type Request, type Response } from "express";
import {
  finishGame,
  getGame,
  isCheckmate,
  isDraw,
  isGameOver,
  isInGame,
  makeMove,
  Turn,
} from "../services/game.services";
import {
  BaseApiError,
  InvalidBodyError,
  InvalidRequestParameter,
  UserAlreadyInGameError,
} from "../errors/ApiErrors";
import { Result } from "../interfaces/game";

const moveController = async (req: Request, res: Response) => {
  try {
    if (!req.params) throw new InvalidRequestParameter();
    if (!req.body) throw new InvalidBodyError();
    if (!req.body.move) throw new InvalidBodyError();
    const { gameId } = req.params;
    const { move } = req.body;
    const { userId } = req as any;
    const inGame = await isInGame(userId, gameId);
    if (!inGame) throw new UserAlreadyInGameError();
    await makeMove(gameId, move);
    const gameOver = await isGameOver(gameId);
    if (gameOver) {
      const checkmate = await isCheckmate(gameId);
      if (checkmate) {
        const turn = await Turn(gameId);
        // If turn is w "white" that means black won and vice versa
        let message;
        if (turn === "w") {
          await finishGame(gameId, Result.BlackWon);
          message = "white won";
        } else if (turn == "b") {
          await finishGame(gameId, Result.WhiteWon);
          message = "black won";
        }
        res.status(200).json({ message });
        return;
      }
      const draw = await isDraw(gameId);
      if (draw) {
        await finishGame(gameId, Result.Draw);
        res.status(200).json({ message: "draw" });
        return;
      }
    }
    const updatedGame = await getGame(gameId);
    const { fen } = updatedGame!;
    res.status(200).json({ fen });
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
