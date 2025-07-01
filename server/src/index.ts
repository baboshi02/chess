import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import cors from "cors";
import signInController from "./controllers/signin";
import cookieParser from "cookie-parser";
import socketHandler from "./socketHandlers";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserModel } from "./models";
import mongoose from "mongoose";
import registerRouter from "./routers/register";
import signinController from "./controllers/signin";
import { register } from "module";
import authenticationMiddleWare from "./middleware/authentication";
import userRouter from "./routers/userRouter";

const MONGOURL = process.env.MONGOURL;
mongoose
  .connect(MONGOURL || "")
  .then(() => console.log("database connection successfully"))
  .catch(() => {
    console.log("database connection unsuccessfull");
  });
dotenv.config();
const app = express();
//middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
const server = createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:5173" } });
io.on("connection", socketHandler);
app.use("/", registerRouter);
app.use("/user", userRouter);

server.listen(3000, () => console.log("Listening in http://localhost:3000"));
