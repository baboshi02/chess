import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { useLocation } from "react-router";
import { UserContext } from "../context/useContext";

interface Game {
  name: string;
  url: string;
}
const SideBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { setIsAuthenticated, setUser } = useContext(UserContext)!;
  const Games: Game[] = [
    { name: "Single Player", url: "/single_player" },
    { name: "Multiplayer", url: "/multiplayer" },
    { name: "Puzzles", url: "/puzzles" },
    { name: "Message", url: "/message" },
    { name: "Dashboard", url: "/dashboard" },
  ];
  const onLogout = async () => {
    const res = await fetch("http://localhost:3000/logout", {
      credentials: "include",
      method: "post",
    });
    if (res.status > 400) return alert("there was an error");
    setIsAuthenticated(false);
    setUser(null);

    navigate("/signin");
  };
  return (
    <div className=" bg-[#181818] flex flex-shrink-0 flex-col p-1  ">
      {Games.map((game) => (
        <Link
          to={game.url}
          className={`${pathname == game.url && "bg-[#303030]"} hover:outline outline-[#303030] hover:cursor-pointer p-1 `}
        >
          {game.name}
        </Link>
      ))}
      <button
        onClick={onLogout}
        className="mt-auto hover:bg-[#303030] hover:border-black rounded  cursor-pointer"
      >
        {" "}
        logout
      </button>
    </div>
  );
};

export default SideBar;
