import { useNavigate } from "react-router";
import { Button } from "./Button";
import axios from "axios";
import socket from "../socket/socket";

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
      navigate("/multiplayer/create-game");
    } catch (e) {
      console.error(e);
    }
  };
  const handleJoinGame = () => {
    navigate("/multiplayer/available-games");
  };
  return (
    <div>
      <Button onClick={handleJoinGame}>Join Game</Button>
      <Button onClick={handleCreateGame}>Create Game</Button>
    </div>
  );
};

export default MultiplayerIndex;
