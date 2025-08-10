import { type Request, type Response } from "express";
import { getGame } from "../services/game.services";
const chessGameController = async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const game = await getGame(gameId, " -_id");
    res.status(200).json(game);
  } catch (error) {
    res.status(400).json({ message: "error occured" });
  }
};

export default chessGameController;
