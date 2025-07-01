import { UserInterface, UserModel } from "../models";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const signinController = async (req: Request, res: Response) => {
  const { firstName, lastName, email, password }: UserInterface = req.body;
  if (!firstName || !lastName || !email || !password) {
    res.json({ message: "You seem to be missing fields" }).status(403);
    return;
  }
  //Check if email exists
  if (await UserModel.findOne({ email: email })) {
    res.status(402).json({ message: "Email already in use" });
    return;
  }
  const createdUser = await UserModel.create({
    firstName,
    lastName,
    email,
    createdAt: Date.now(),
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
    });
};
export default signinController;
