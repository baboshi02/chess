import express, { Request, Response, NextFunction } from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import path from "path";

const app = express();
const server = createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:5173" } });

io.on("connection", (socket) => {
  console.log("user connected");
  socket.on("message", (message) => {
    console.log("sender sent", message);
    socket.emit("message", message);
  });
});
app.get("/", (req, res) => {
  res.send("Hello world\n");
  //throw new Error("Something went wring");
});

app.get("/images", (req, res) => {
  res.sendFile(path.join(__dirname, "../images/image.png"));
});
server.listen(3000, () => console.log("Listening in http://localhost:3000"));
