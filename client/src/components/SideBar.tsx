import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLocation } from "react-router";
import { UserContext } from "../context/useContext";
import axios, { isAxiosError } from "axios";
import socket from "../socket/socket";
import { ROUTES } from "../constants/routes";

interface Game {
  name: string;
  url: string;
}
const SideBar = () => {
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

  const { pathname } = useLocation();
  const { user } = useContext(UserContext)!;
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(UserContext)!;
  const Games: Game[] = [
    { name: "Single Player", url: "/single-player" },
    { name: "Multiplayer", url: "/multiplayer" },
    // { name: "Create Game", url: "/create_game" },
    { name: "Available Games ", url: "/available_games" },
    { name: "custom", url: ROUTES.CUSTOMBOARD },
    { name: "Current Games", url: "/current-games" },
  ];
  const onLogout = async () => {
    try {
      await axios.post("/api/logout", undefined, {
        withCredentials: true,
      });
      setIsAuthenticated(false);
      navigate("/login");
    } catch (err) {
      if (isAxiosError(err)) {
        console.error(err.message);
      }
      console.error(err);
    }
  };
  return (
    <div className=" bg-[#181818] flex flex-shrink-0 flex-col p-1  ">
      {Games.map((game, index) => (
        <Link
          key={index}
          to={game.url}
          className={`${pathname == game.url && "bg-[#303030]"} hover:outline outline-[#303030] hover:cursor-pointer p-1 `}
        >
          {game.name}
        </Link>
      ))}
      <div className="mt-auto">
        {user && <p>Hello {user.userName}</p>}
        <button
          onClick={onLogout}
          className="hover:outline outline-[#303030] hover:cursor-pointer p-1 w-full "
        >
          {" "}
          logout
        </button>
        {isConnected === false ? (
          <p className="bg-red-500 p-1"> disconnected</p>
        ) : (
          <p className="bg-green-500 p-1">connected</p>
        )}
      </div>
    </div>
  );
};

export default SideBar;
