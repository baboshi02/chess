import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLocation } from "react-router";
import { UserContext } from "../context/useContext";
import axios, { isAxiosError } from "axios";
import socket from "../socket/socket";
import { ROUTES } from "../routes/MyRoutes";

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
    { name: "Single Player", url: ROUTES.SINGLEPLAYER },
    { name: "Multiplayer", url: ROUTES.MULTIPLAYER },
    //TODO: To add board editor feature
    // { name: "Board Editor", url: ROUTES.CUSTOMBOARD },
  ];
  const onLogout = async () => {
    try {
      await axios.post("/api/logout", undefined, {
        withCredentials: true,
      });
      setIsAuthenticated(false);
      navigate(ROUTES.LOGIN);
    } catch (err) {
      if (isAxiosError(err)) {
        console.error(err.message);
      }
      console.error(err);
    }
  };
  return (
    <>
      <div className=" hidden sm:flex bg-[#181818]  flex-shrink-0 flex-col p-1  ">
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
          {user && <p>Hello {user.username}</p>}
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
      <button className=" sm:hidden  self-start">
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
            fill="currentColor"
            fill-rule="evenodd"
            clip-rule="evenodd"
          ></path>
        </svg>
      </button>
    </>
  );
};

export default SideBar;
