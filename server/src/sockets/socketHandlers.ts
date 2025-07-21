import { Socket, Server } from "socket.io";

const socketHandler = (io: Server, socket: Socket) => {
  socket.on("create_game", (gameId) => {
    socket.join(gameId);
    socket.emit("response", "game created");
  });
  socket.on("join_game", (gameId) => {
    socket.join(gameId);
    io.to(gameId).emit("game_joined", gameId);
  });
  socket.on("move", ({ from, to }) => {
    console.log("from: ", from, "to: ", to);
  });
};
export default socketHandler;
