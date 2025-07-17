import { useParams } from "react-router";
import type useSocket from "../hooks/useSocket";

const Game = () => {
  const { id } = useParams();
  return <div>{id}</div>;
};

export default Game;
