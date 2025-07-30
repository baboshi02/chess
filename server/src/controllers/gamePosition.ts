import { type Request, type Response } from "express";
import { getGame } from "../services/game.services";
const chessPositionController = async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const fen = await getGame(gameId, "fen -_id");
    res.status(200).json(fen);
  } catch (error) {
    res.status(400).json({ message: "error occured" });
  }
};

export default chessPositionController;
