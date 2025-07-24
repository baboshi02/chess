import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import socketHandler from "./sockets/socketHandlers";
import connectDatabase from "./database";
import connectApp from "./app";
//TODO: Wrap all database methods in functions
//TODO: Make sure that when a user creates a game or is in a game to not be able to join game
//TODO: Make all code modular
//TODO: Implement tests
//TODO: Implement rooms becaues currently the socket emits to everyone
//TODO: Implement tests
//TODO: Implement stockfish with different levels
//TODO: Implement puzzles
//TODO: Fix Schema by applying game id to be the actual id

dotenv.config();
//database connection
const MONGOURL = process.env.MONGOURL || "";
connectDatabase(MONGOURL);
//appconnecrtion
const app = connectApp();
//http
const server = createServer(app);
//sockets
const io = new Server(server, {
  cors: { origin: "http://localhost:5173" },
});
app.set("io", io);
io.on("connection", (socket) => socketHandler(io, socket));

server.listen(3000, () => console.log("Listening in http://localhost:3000"));
