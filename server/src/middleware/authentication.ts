import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserModel } from "../models";

dotenv.config();
const authenticationMiddleWare = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { token } = req.cookies;
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "",
    ) as JwtPayload;
    const { id } = decoded;
    const user = await UserModel.findById(id);
    if (!user) {
      return res.send(404).json({ message: "user not found" });
    }
    next();
  } catch {
    return res.send(400).json({ message: "looks like user is not verified" });
  }
};

export default authenticationMiddleWare;
