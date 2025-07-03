import { Request, Response } from "express";
import { UserModel } from "../models";
import jwt from "jsonwebtoken";

const loginController = async (req: Request, res: Response) => {
  try {
    const errorMessage = "email or password wrong";
    console.log("body: ", req.body);
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });
    if (!user) {
      res.status(401).json({ message: errorMessage });
      return;
    }
    const isPasswordMatch = user.password === password;
    if (!isPasswordMatch) {
      res.status(401).json({ message: errorMessage });
      return;
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "secret");
    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        secure: false,
      })
      .json({ message: "Logged in successfully", user });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Make sure to fill all the fields" });
  }
};

export default loginController;
