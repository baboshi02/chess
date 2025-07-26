import { useParams } from "react-router";
import ChessBoard from "../components/chessboard";
import { DEFAULT_POSITION, type Square } from "chess.js";
import { useEffect, useState } from "react";
import socket from "../socket/socket";
import axios from "axios";
//TODO: Change game joining and game creating logic to http in place of socket io
const MultiplayerChessBoard = () => {
  const { gameId } = useParams();
  const [fen, setFen] = useState(DEFAULT_POSITION);
  const [isGameOver, setIsGameOver] = useState(false);
  const onDrop = async (source: Square, destination: Square) => {
    const move = {
      from: source,
      to: destination,
      promotion: "q",
    };
    await axios.post(`/api/games/${gameId}/move`, { move });
  };
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`/api/games/${gameId}/position`, {
        withCredentials: true,
      });
      setFen(res.data.fen);
    };
    fetchData();
    socket.on("move", (fen) => {
      console.log("fen: ", fen);
      setFen(fen);
    });
    socket.on("game_over", () => setIsGameOver(true));
  }, []);
  return (
    <div className="text-center">
      <ChessBoard
        boardWidth={500}
        position={fen}
        isGameOver={isGameOver}
        onDrop={onDrop}
      />
      {isGameOver && <p>Game Over</p>}
    </div>
  );
};

export default MultiplayerChessBoard;
