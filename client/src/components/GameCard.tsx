import { useNavigate } from "react-router";
import socket from "../socket/socket";
import axios from "axios";

import chessimage from "../public/Chessboard.png";
interface Props {
  player1: string;
  gameId: string;
}
const GameCard = ({ player1, gameId }: Props) => {
  const navigate = useNavigate();
  const handleClick = async () => {
    try {
      socket.emit("join_game", gameId);
      await axios.post(`/api/games/${gameId}`, undefined, {
        withCredentials: true,
      });
      navigate(`/games/${gameId}`);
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
