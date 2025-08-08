import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import jwt, { JwtPayload } from "jsonwebtoken";
import { getUserById } from "../services/user.services";
import { BaseApiError, VerificationError } from "../errors/ApiErrors";

//TODO: fix user state
dotenv.config();

const authenticationMiddleWare = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { token } = req.cookies;
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "",
    ) as JwtPayload;
    const { id } = decoded;
    const user = await getUserById(id);
    if (!user) {
      throw new VerificationError();
    }
    (req as any).userId = user.id;
    next();
  } catch (error) {
    if (error instanceof BaseApiError) {
      res.status(401);
    }
    res.status(401).json({ message: "looks like user is not verified" });
    return;
  }
};

export default authenticationMiddleWare;
