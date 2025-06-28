import { Link } from "react-router";
import { useLocation } from "react-router";

interface Game {
  name: string;
  url: string;
}
const SideBar = () => {
  const { pathname } = useLocation();
  const Games: Game[] = [
    { name: "Single Player", url: "/single_player" },
    { name: "Multiplayer", url: "/multiplayer" },
    { name: "Puzzles", url: "/puzzles" },
    { name: "Message", url: "/message" },
    { name: "Dashboard", url: "/dashboard" },
  ];
  return (
    <div className=" bg-[#181818]  flex flex-col  border-r p-1  border-r-black">
      {Games.map((game) => (
        <Link
          to={game.url}
          className={`${pathname == game.url && "bg-[#303030]"} hover:outline outline-[#303030] hover:cursor-pointer p-1 `}
        >
          {game.name}
        </Link>
      ))}
    </div>
  );
};

export default SideBar;
