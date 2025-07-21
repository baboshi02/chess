import { type Request, type Response } from "express";
import { GameModel } from "../models/game";

const position = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const fen = await GameModel.findOne({ gameId: id }, "fen");
    res.status(200).json(fen);
  } catch (error) {
    res.status(400).json({ message: "error occured" });
  }
};

export default position;
