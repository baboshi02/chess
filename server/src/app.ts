import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routers/user";
import registerRouter from "./routers/register";
import gameRouter from "./routers/game";
import authenticationMiddleWare from "./middleware/authentication";
//TODO: Add admin only routes
//TODO: Fix the problem with changing player turn from object id to be only color
const connectApp = () => {
  const app = express();
  //middleware
  app.use(cors({ origin: "http://localhost:5173", credentials: true }));
  app.use(express.json());
  app.use(cookieParser());
  //routes
  app.use("/", registerRouter);
  app.use("/users", authenticationMiddleWare, userRouter);
  app.use("/games", authenticationMiddleWare, gameRouter);
  return app;
};
export default connectApp;
