import { useParams } from "react-router";
import type useSocket from "../hooks/useSocket";
import { Chessboard } from "react-chessboard";

const Game = () => {
  const { id } = useParams();
  return <Chessboard />;
};

export default Game;
