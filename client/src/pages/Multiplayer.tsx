import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("localhost:3000");
const Multiplayer = () => {
  const [message, setMessage] = useState("");
  const [text, setText] = useState("");
  useEffect(() => {
    socket.on("multiplayer", (message) => {
      console.log(message);
      setMessage(message);
    });
    return () => {
      socket.off("multiplayer");
    };
  }, []);
  return (
    <div>
      <h1>{message}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          socket.emit("multiplayer", text);
          setText("");
        }}
      >
        <input
          className="bg-gray-200 text-black"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </form>
    </div>
  );
};

export default Multiplayer;
