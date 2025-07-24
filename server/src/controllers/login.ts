import { Request, Response } from "express";
import { getUser, userExists } from "../models/user";
import jwt from "jsonwebtoken";

class FieldsError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
class EmptyBodyError extends Error {
  constructor(message?: string) {
    super(message);
  }
}
const loginController = async (req: Request, res: Response) => {
  try {
    if (!req.body) {
      throw new EmptyBodyError();
    }
    const { email, password } = req.body;
    if (!(email && password)) {
      throw new EmptyBodyError();
    }
    const user = await getUser({ email });
    if (!user) {
      throw new FieldsError();
    }
    const isPasswordMatch = user.password === password;
    if (!isPasswordMatch) {
      throw new FieldsError();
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
    if (error instanceof FieldsError) {
      res.status(400).json({ message: "email or password wrong" });
      return;
    }
    if (error instanceof EmptyBodyError) {
      res.status(400).json({
        message: 'send valid body {email:"email",password:"password"}',
      });
      return;
    }
    console.error(error);
    res.status(400).json({ message: "Make sure to fill all the fields" });
  }
};

export default loginController;
