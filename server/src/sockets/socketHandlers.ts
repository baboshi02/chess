import { Socket, Server } from "socket.io";

const socketHandler = (io: Server, socket: Socket) => {
  socket.on("create_game", (gameId) => {
    socket.join(gameId);
    socket.emit("response", "game created");
    console.log("rooms of create:  ", Array.from(socket.rooms));
    console.log("1:", `'${gameId}'`);
  });
  socket.on("join_game", (gameId) => {
    console.log("2:", `'${gameId}'`);
    socket.join(gameId);
    console.log("rooms of joined:  ", Array.from(socket.rooms));
    socket.to(gameId).emit("game_joined", gameId);
  });
  socket.on("message", (message) => {
    io.emit("message", message);
  });
};
export default socketHandler;
