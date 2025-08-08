import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import socketHandler from "./sockets/socketHandlers";
import connectDatabase from "./database";
import connectApp from "./app";

//TODO: Implement stockfish with different levels
//TODO: Implement puzzles
//TODO: Implement password hashing algorithm
//TODO: utilize process env more effieciently
//TODO: Make user to only be able to get into one game if he chooses to make another game then the first one should be counted as resigned
//TODO: Implement Basic Time Control
//TODO: Implement error middleware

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
