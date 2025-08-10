import { Router } from "express";
import {
  getAllUsersController,
  getUserController,
} from "../controllers/getUsersController";

const userRouter = Router();
userRouter.get("/me", getUserController);
userRouter.get("/", getAllUsersController);
export default userRouter;
