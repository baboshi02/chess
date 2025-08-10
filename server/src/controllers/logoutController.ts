import { Request, Response } from "express";
const logoutController = (req: Request, res: Response) => {
  res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    })
    .json({ message: "logged out successfully" });
};
export default logoutController;
