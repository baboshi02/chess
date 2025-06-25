import { useEffect, useState } from "react";
import { io } from "socket.io-client";
const socket = io("localhost:3000");
const Messaging = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  useEffect(() => {
    socket.on("message", (msg) => setMessages((prev) => [...prev, msg]));
    return () => {
      socket.off("message");
    };
  }, []);
  return (
    <div>
      <h1> send message</h1>
      <div>
        {messages.map((message) => (
          <h1>{message}</h1>
        ))}
      </div>
      <form
        className="w-full "
        onSubmit={(e) => {
          e.preventDefault();
          socket.emit("message", message);
          setMessage("");
        }}
      >
        <input
          className="absolute text-black bottom-0 left-0 right-0  h-6 bg-gray-100"
          onChange={(e) => setMessage(e.target.value)}
          value={message}
        />
      </form>
    </div>
  );
};

export default Messaging;
