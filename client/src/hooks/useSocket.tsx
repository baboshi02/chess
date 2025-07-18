// useSocket.ts
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

const useSocket = (link: string) => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io(link, {
        withCredentials: true,
      });
    }

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Socket connected...");
      setIsConnected(true);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
      setIsConnected(false);
    });

    socket.on("reconnect", (attempts) => {
      console.log("Reconnected after", attempts, "attempts");
      setIsConnected(true);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("reconnect");
      // socket.disconnect(); // optional — use if you want to fully disconnect on unmount
    };
  }, [link]);

  return { socket: socketRef.current, isConnected };
};

export default useSocket;
