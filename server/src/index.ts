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
app.get("/", (req, res) => {
  res.send("Hello world\n");
});

app.use("/register", registerRouter);

app.get("/user", async (req, res) => {
  console.log("params: ", req.params);
  const { token } = req.cookies;
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "",
    ) as JwtPayload;
    console.log("decoded: ", decoded);
    if (!decoded) {
      res.status(403).json({ message: "invalid cookie" });
      return;
    }
    const id = decoded.id;
    const user = await UserModel.findOne({ _id: id });
    console.log("user: ", user);
    res.json(user).status(200);
  } catch {
    res.status(401).json({ message: "JWT not verified" });
  }
});

app.get("/users", async (req, res) => {
  const User = await UserModel.find({});
  res.status(200).json(User);
});

server.listen(3000, () => console.log("Listening in http://localhost:3000"));
