import { useEffect, useState } from "react";
import useConnectSocket from "../hooks/useSocket";
const Messaging = () => {
  const [message, setMessage] = useState("");
  const [incomingMessage, setIncomingMessage] = useState("");
  const { socket, isConnected } = useConnectSocket("localhost:3000");
  socket.on("message", (msg) => {
    console.log("Message: ", msg);
    setIncomingMessage(msg);
  });
  return (
    <div>
      {isConnected ? <h1>Connection established</h1> : <h1>No connection</h1>}
      <div>{incomingMessage}</div>
      <form
        className="w-full "
        onSubmit={(e) => {
          e.preventDefault();
          socket.emit("message", message);
          setMessage("");
        }}
      >
        <input
          className=" text-black bottom-0 left-0 right-0  h-6 bg-gray-100"
          onChange={(e) => setMessage(e.target.value)}
          value={message}
        />
      </form>
    </div>
  );
};

export default Messaging;
