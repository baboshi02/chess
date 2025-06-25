import { useState } from "react";
import useConnectSocket from "./hooks/useSocket";
const Messaging = () => {
  const [message, setMessage] = useState("");
  const { socket, isConnected } = useConnectSocket("localhost:3000");
  return (
    <div>
      {isConnected ? <h1>Connection established</h1> : <h1>No connection</h1>}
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
