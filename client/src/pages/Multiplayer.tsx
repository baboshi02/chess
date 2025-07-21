import { useParams } from "react-router";
import ChessBoard from "../components/chessboard";
import { DEFAULT_POSITION, type Square } from "chess.js";
import { useEffect, useState } from "react";
import socket from "../socket/socket";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
//TODO: Change game joining and game creating logic to http in place of socket io
const Multiplayer = () => {
  const { id } = useParams();
  const [fen, setFen] = useState(DEFAULT_POSITION);

  const onDrop = async (source: Square, destination: Square) => {
    const move = {
      from: source,
      to: destination,
      promotion: "q",
    };
    await axios.post(`/api/games/${id}/move`, { move });
  };
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`/api/games/${id}/position`, {
        withCredentials: true,
      });
      setFen(res.data.fen);
    };
    fetchData();
    socket.on("move", ({ move, fen }) => {
      setFen(fen);
    });
  }, []);
  const [isGameOver, setIsGameOver] = useState(false);
  return (
    <div className="text-center">
      <ChessBoard
        boardWidth={500}
        position={fen}
        isGameOver={isGameOver}
        onDrop={onDrop}
      />
    </div>
  );
};

export default Multiplayer;
