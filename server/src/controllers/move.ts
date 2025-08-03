import { type Request, type Response } from "express";
import {
  finishGame,
  getGame,
  isCheckmate,
  isDraw,
  isGameOver,
  isInGame,
  isUserTurn,
  makeMove,
  toggleTurns,
  Turn,
} from "../services/game.services";
import {
  BaseApiError,
  InvalidBodyError,
  InvalidRequestParameter,
  NotUserTurn,
  UserAlreadyInGameError,
} from "../errors/ApiErrors";
import { Result } from "../interfaces/game";

//TODO: Refactor this monstrosity
const moveController = async (req: Request, res: Response) => {
  try {
    if (!req.params) throw new InvalidRequestParameter();
    if (!req.body) throw new InvalidBodyError();
    if (!req.body.move) throw new InvalidBodyError();
    const io = req.app.get("io");
    const { gameId } = req.params;
    const { move } = req.body;
    const { userId } = req as any;
    const inGame = await isInGame(userId, gameId);
    if (!inGame) throw new UserAlreadyInGameError();
    const userTurn = await isUserTurn(gameId, userId);
    if (!userTurn) throw new NotUserTurn();
    await makeMove(gameId, move);
    await toggleTurns(gameId);
    const updatedGame = await getGame(gameId);
    const { fen } = updatedGame!;
    const gameOver = await isGameOver(gameId);
    if (gameOver) {
      const checkmate = await isCheckmate(gameId);
      if (checkmate) {
        const turn = await Turn(gameId);
        // If turn is w "white" that means black won and vice versa
        let message;
        if (turn === "w") {
          await finishGame(gameId, Result.BlackWon);
          message = "black won";
        } else if (turn == "b") {
          await finishGame(gameId, Result.WhiteWon);
          message = "white won";
        }
        io.to(gameId).emit("move", fen);
        io.to(gameId).emit("game_over", message);
        res.status(200).json({ message });
        return;
      }
      const draw = await isDraw(gameId);
      if (draw) {
        await finishGame(gameId, Result.Draw);
        const message = "draw";
        res.status(200).json({ message });
        io.to(gameId).emit("game_over", message);
        return;
      }
    }
    io.to(gameId).emit("move", fen);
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
