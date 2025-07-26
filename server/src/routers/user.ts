import { Router } from "express";
import authenticationMiddleWare from "../middleware/authentication";
import {
  getAllUsersController,
  getUserController,
} from "../controllers/getUsers";

const userRouter = Router();
userRouter.get("/me", getUserController);
userRouter.get("/", getAllUsersController);
export default userRouter;
