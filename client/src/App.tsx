import { Navigate, Outlet } from "react-router";
import SideBar from "./components/SideBar";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "./context/useContext";
import socket from "./socket/socket";
const App = () => {
  const { user, isAuthenticated } = useContext(UserContext)!;
  if (isAuthenticated === false) return <Navigate to="/login" />;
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
  return (
    <div className="h-screen text-white bg-[#212121] flex">
      {!user ? (
        <p>Loading...</p>
      ) : (
        <>
          <SideBar connected={isConnected} />
          <div className="flex justify-center items-center  flex-grow    ">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default App;
