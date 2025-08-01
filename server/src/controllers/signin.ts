import { createUser, userExists } from "../services/user.services";
import { UserInterface } from "../interfaces/user";
import { Request, Response } from "express";
import {
  BaseApiError,
  InvalidBodyError,
  UserExistsError,
} from "../errors/ApiErrors";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const signinController = async (req: Request, res: Response) => {
  try {
    if (!req.body) throw new InvalidBodyError();
    const { userName, email, password }: UserInterface = req.body;
    if (!userName || !email || !password) {
      throw new InvalidBodyError();
    }
    //Check if email exists
    if (await userExists({ email: email })) {
      throw new UserExistsError();
    }
    const createdUser = await createUser({
      userName,
      email,
      password,
    });
    const token = jwt.sign(
      { id: createdUser.id },
      process.env.JWT_SECRET || "secret",
    );
    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        secure: false,
      })
      .json(createdUser);
  } catch (error) {
    if (error instanceof BaseApiError) {
      res.status(error.statusCode).json({
        message: error.message,
      });
    } else {
      console.error(error);
      res.status(400).json({ message: "unknown error occured" });
    }
  }
};
export default signinController;
