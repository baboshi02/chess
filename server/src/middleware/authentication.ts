import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserModel } from "../models/user";

//TODO: fix user state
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
      res.status(403).json({ message: "user not found" });
      return;
    }
    (req as any).userId = user.id;
    next();
  } catch {
    res.status(403).json({ message: "looks like user is not verified" });
    return;
  }
};

export default authenticationMiddleWare;
