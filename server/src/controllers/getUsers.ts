import { Request, Response } from "express";
import { getUserById } from "../models/user";
import jwt, { JwtPayload } from "jsonwebtoken";
import { getUsers } from "../models/user";
import dotenv from "dotenv";

dotenv.config();
export const getAllUsers = async (req: Request, res: Response) => {
  const allUsers = await getUsers();
  res.status(200).json(allUsers);
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const { token } = req.cookies;
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "baboshi",
    ) as JwtPayload;
    const { id } = decoded;
    const user = await getUserById(id);
    if (!user) res.status(404).json({ message: "user not found" });
    res.status(200).json({ user });
  } catch (e: any) {
    res.status(403).json({ message: "error verifying jwt" });
  }
};
