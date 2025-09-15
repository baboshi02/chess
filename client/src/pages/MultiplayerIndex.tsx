import { Link, useNavigate } from "react-router";
import { Button } from "@src/components/Button";
import axios from "axios";
import socket from "@src/socket/socket";
import { ROUTES } from "@src/routes/MyRoutes";

const MultiplayerIndex = () => {
  const navigate = useNavigate();
  const handleCreateGame = async () => {
    try {
      const res = await axios.post<string>("/api/games", undefined, {
        withCredentials: true,
      });
      const gameId = res.data;
      //I am emitting create_game with game id to join socket room
      socket.emit("create_game", gameId);
      navigate(ROUTES.CREATEGAME);
    } catch (e) {
      console.error(e);
    }
  };
  const handleJoinGame = () => {
    navigate(ROUTES.AVAILABLEGAMES);
  };
  return (
    <div>
      <Button onClick={handleJoinGame}>Join Game</Button>
      <Button onClick={handleCreateGame}>Create Game</Button>
      <Link to={ROUTES.CURRENT_GAMES}> <Button>Games Joined</Button></Link>
    </div>
  );
};

export default MultiplayerIndex;
