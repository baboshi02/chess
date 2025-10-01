import { useState } from "react";
import ButtonDown from "./ButtonDown";
import ButtonUp from "./ButtonUp";
import { ROUTES } from "@src/routes/MyRoutes";
import { Button } from "./Button";
import { useNavigate } from "react-router";
const MobileSideBar = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const navigate = useNavigate();
  interface Game {
    name: string;
    url: string;
  }
  const games: Game[] = [
    { name: "Single Player", url: ROUTES.SINGLEPLAYER },
    { name: "Multiplayer", url: ROUTES.MULTIPLAYER },
    //TODO: To add board editor feature
    // { name: "Board Editor", url: ROUTES.CUSTOMBOARD },
  ];
  return (
    <div className="sm:hidden ">
      <button
        className=" self-start z-30 relative"
        onClick={() => setIsEnabled((prev) => !prev)}
      >
        {isEnabled ? <ButtonUp /> : <ButtonDown />}
      </button>
      {isEnabled && (
        <div className="flex gap-1  flex-col justify-center items-center sm-hidden text-3xl  absolute top-0 right-0 left-0 bottom-0 bg-[#212121] z-10 ">
          {games.map((game) => (
            <Button
              onClick={() => {
                setIsEnabled(false);
                navigate(game.url);
              }}
            >
              {game.name}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default MobileSideBar;
