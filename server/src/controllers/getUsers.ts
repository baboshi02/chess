import { Request, Response } from "express";
import { getUserById } from "../database/user";
import { getUsers } from "../database/user";
import dotenv from "dotenv";
import { BaseApiError } from "../errors/ApiErrors";

dotenv.config();
export const getAllUsersController = async (req: Request, res: Response) => {
  const allUsers = await getUsers();
  res.status(200).json(allUsers);
};

export const getUserController = async (req: Request, res: Response) => {
  try {
    const { userId } = req as any;
    const user = await getUserById(userId);
    if (!user) throw new Error("user not found");
    res.status(200).json(user);
  } catch (error: any) {
    if (error instanceof BaseApiError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }
    res.status(403).json({ message: "error verifying jwt" });
  }
};
