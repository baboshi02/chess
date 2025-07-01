import { Socket } from "socket.io";

const socketHandler = (socket: Socket) => {
  socket.on("message", (message) => {
    console.log("sender sent", message);
    socket.emit("message", "You sent: " + message);
  });
  socket.on("multiplayer", (move) => {
    console.log("the move played is:", move);
    socket.emit("multiplayer", "Succesfully connected");
  });
};
export default socketHandler;
