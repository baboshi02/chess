import { Router } from "express";
import authenticationMiddleWare from "../middleware/authentication";
import { getAllUsers, getUser } from "../controllers/getAllUsers";

const userRouter = Router();
userRouter.get("/", getUser);
userRouter.get("/all", getAllUsers);
export default userRouter;
