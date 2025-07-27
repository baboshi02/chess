import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import socketHandler from "./sockets/socketHandlers";
import connectDatabase from "./database";
import connectApp from "./app";
//TODO: Implement stockfish with different levels
//TODO: Implement puzzles
//TODO: Fix Schema by applying game id to be the actual id
//TODO: Implement password hashing algorithm
//TODO: Fix response  of enpoints so that when user expects a response he gets it directly not wrapped in an object
//TODO: Fix response  of endpoints that have messages to return type {message:"message"} s
//TODO: utilize process env more effieciently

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
