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
import bcrypt from "bcrypt";

dotenv.config();
const signinController = async (req: Request, res: Response) => {
  try {
    if (!req.body) {
      console.log("invalid body");
      throw new InvalidBodyError();
    }
    const { username, email, password }: UserInterface = req.body;
    if (!(username && email && password)) {
      console.log("username: ", username);
      console.log("password: ", password);
      console.log("email: ", email);
      console.log("Invalid parameter");
      throw new InvalidBodyError();
    }
    if (await userExists({ email: email })) {
      throw new UserExistsError();
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await createUser({
      username,
      email,
      password: hashedPassword,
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
