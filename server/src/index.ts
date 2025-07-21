import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import userRouter from "./routers/user";
import registerRouter from "./routers/register";
import gameRouter from "./routers/game";
import socketHandler from "./sockets/socketHandlers";
import authenticationMiddleWare from "./middleware/authentication";
//TODO: Wrap all database methods in functions
//TODO: Make sure that when a user creates a game or is in a game to not be able to join game
//TODO: Implement rooms becaues currently the socket emits to everyone
//TODO: Implement stockfish with different levels
//TODO: Implement puzzles
//TODO: Fix Schema by applying game id to be the actual id

//database connection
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
//http
const server = createServer(app);
app.use("/", registerRouter);
app.use("/users", authenticationMiddleWare, userRouter);
app.use("/games", authenticationMiddleWare, gameRouter);
//sockets
export const io = new Server(server, {
  cors: { origin: "http://localhost:5173" },
});
io.on("connection", (socket) => socketHandler(io, socket));
server.listen(3000, () => console.log("Listening in http://localhost:3000"));
