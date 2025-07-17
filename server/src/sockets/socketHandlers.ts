import { Socket, Server } from "socket.io";

const socketHandler = (io: Server, socket: Socket) => {
  socket.on("create_game", (gameId) => {
    socket.join(gameId);
    console.log("you joined with id:", gameId);
  });
  socket.on("join_game", (gameId) => {
    console.log("gameId: ", gameId);
    socket.join(gameId);
    io.emit("game_joined", gameId);
  });
  socket.on("message", (message) => {
    io.emit("message", message);
  });
};
export default socketHandler;
