import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { UserInterface, UserModel } from "./models";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
const server = createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:5173" } });
const MONGOURL = process.env.MONGOURL;
mongoose
  .connect(MONGOURL!)
  .then(() => console.log("socket connected successfully"))
  .catch(() => {
    console.log("connection unsuccessfull");
  });
io.on("connection", (socket) => {
  socket.on("message", (message) => {
    console.log("sender sent", message);
    socket.emit("message", message);
  });
  socket.on("multiplayer", (move) => {
    console.log("the move played is:", move);
    socket.emit("multiplayer", "Succesfully connected");
  });
});
app.get("/", (req, res) => {
  res.send("Hello world\n");
  //throw new Error("Something went wring");
});

app.post("/signin", async (req, res) => {
  const { firstName, lastName, email, createdAt, password }: UserInterface =
    req.body;
  if (await UserModel.findOne({ email: email }).exec()) {
    res.json({ message: "Email already in use" }).status(400);
    return;
  }
  const createdUser = await UserModel.create({
    firstName,
    lastName,
    email,
    createdAt,
    password,
  });
  res
    .json({
      message: "Successfully created user with ID" + createdUser.id,
    })
    .status(200);
});

app.get("/images", (req, res) => {
  res.sendFile(path.join(__dirname, "../images/image.png"));
});

server.listen(3000, () => console.log("Listening in http://localhost:3000"));
