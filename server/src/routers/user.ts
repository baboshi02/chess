import { Router } from "express";
import authenticationMiddleWare from "../middleware/authentication";
import { getAllUsers, getUser } from "../controllers/getUsers";

const userRouter = Router();
userRouter.get("/me", getUser);
userRouter.get("/", getAllUsers);
export default userRouter;
