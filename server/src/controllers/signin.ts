import { createUser, userExists } from "../services/user.services";
import { UserInterface } from "../interfaces/user";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
class EmptyBodyError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
class UserExistsError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
const signinController = async (req: Request, res: Response) => {
  try {
    if (!req.body) throw new EmptyBodyError();
    const { userName, email, password }: UserInterface = req.body;
    if (!userName || !email || !password) {
      throw new EmptyBodyError();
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
      .json({
        message: "Successfully created user with ID" + createdUser.id,
        user: createdUser,
      });
  } catch (error) {
    if (error instanceof EmptyBodyError) {
      res.status(400).json({
        message: "Provide valid body: {password,email,firstName,lastName}",
      });
    } else if (error instanceof UserExistsError) {
      res
        .status(400)
        .json({ message: "User already exits, change email or userName" });
    } else {
      console.error(error);
      res.status(400).json({ message: "unknown error occured" });
    }
  }
};
export default signinController;
