import { Socket } from "socket.io";

const socketHandler = (socket: Socket) => {
  socket.on("message", (message) => {
    socket.emit("message", "You sent: " + message);
  });
  socket.on("multiplayer", (move) => {
    socket.emit("multiplayer", "Succesfully connected");
  });
};
export default socketHandler;
