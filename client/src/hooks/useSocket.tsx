import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const useSocket = (link: string) => {
  const socket = io(link);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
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
  }, []);

  return { socket, isConnected };
};
export default useSocket;
