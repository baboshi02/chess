import { Request, Response } from "express";

const currentGameController = async (req: Request, res: Response) => {
  const { id } = req.query;
  console.log(req.query);
  res.status(201).json({ message: `id: ${id}` });
};

export default currentGameController;
