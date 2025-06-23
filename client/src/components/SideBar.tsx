import { Link } from "react-router";
import { useLocation } from "react-router";

const SideBar = () => {
  const { pathname } = useLocation();
  const Games = [{ name: "Single Player", url: "/single_player" }];
  return (
    <div className=" bg-[#181818] justify-between  border-r p-1  border-r-black">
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
