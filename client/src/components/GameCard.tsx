import { useNavigate } from "react-router";
import socket from "../socket/socket";
import axios from "axios";

import chessimage from "../public/Chessboard.png";
//Fix action
interface Props {
  player1: string;
  gameId: string;
  action: "join" | "rejoin";
}
const GameCard = ({ player1, gameId, action }: Props) => {
  const navigate = useNavigate();
  const handleClick = async () => {
    try {
      socket.emit("join_game", gameId);
      action === "join" &&
        (await axios.post(`/api/games/${gameId}/join`, undefined, {
          withCredentials: true,
        }));
      navigate(`/multiplayer/${gameId}`);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div onClick={handleClick} className=" p-2 rounded ">
      <img src={chessimage} />
      <p>createdBy: {player1}</p>
      <p>Game id: {gameId}</p>
    </div>
  );
};

export default GameCard;
