import { UserInterface, UserModel } from "../models";
import { Request, Response } from "express";

const signInEndpoint = async (req: Request, res: Response) => {
  const { firstName, lastName, email, createdAt, password }: UserInterface =
    req.body;
  if (await UserModel.findOne({ email: email }).exec()) {
    res.json({ message: "Email already in use" }).status(400);
    return;
  }
  const createdUser = await UserModel.create({
    firstName,
    lastName,
    email,
    createdAt,
    password,
  });
  res
    .json({
      message: "Successfully created user with ID" + createdUser.id,
    })
    .status(200);
};
export default signInEndpoint;
