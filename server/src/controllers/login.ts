import { Request, Response } from "express";
import { UserModel } from "../models";
import jwt from "jsonwebtoken";

const loginController = async (req: Request, res: Response) => {
  const errorMessage = "email or password wrong";
  const { email, password } = req.body;
  const userMatch = await UserModel.findOne({ email: email });
  if (!userMatch) {
    res.status(401).json({ message: errorMessage });
    return;
  }
  const isPasswordMatch = userMatch.password === password;
  if (!isPasswordMatch) {
    res.status(401).json({ message: errorMessage });
    return;
  }
  const token = jwt.sign(
    { id: userMatch.id },
    process.env.JWT_SECRET || "secret",
  );
  res
    .status(200)
    .cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    })
    .json({ message: "logged in successfully" });
};

export default loginController;
