import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const useConnectSocket = (link: string) => {
  const socket = io(link);
  const [isConnected, setIsConnected] = useState(socket.connected);
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Socket Connected...");
      setIsConnected(true);
    });
    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected...", reason);
      setIsConnected(false);
    });
    socket.on("reconnect", (attempts) => {
      console.log("Reconnected after ", attempts, " atempt");
      setIsConnected(true);
    });
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("reconnect");
    };
  }, [socket]);

  return { socket, isConnected };
};
export default useConnectSocket;
