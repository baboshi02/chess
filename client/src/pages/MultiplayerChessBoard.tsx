import { useParams } from "react-router";
import ChessBoard from "@src/components/chessboard";
import { DEFAULT_POSITION, type Square } from "chess.js";
import { useContext, useEffect, useState } from "react";
import socket from "../socket/socket";
import axios from "axios";
import type GameInterface from "@src/interfaces/game";
import { UserContext } from "@src/context/useContext";
import { useQuery } from "@tanstack/react-query";
//TODO: Refactor fetching datato react query
const MultiplayerChessBoard = () => {
  const { user } = useContext(UserContext)!;
  const { gameId } = useParams();
  const [fen, setFen] = useState(DEFAULT_POSITION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameOverMessage, setGameOverMessage] = useState("");
  const onDrop = async (source: Square, destination: Square) => {
    const move = {
      from: source,
      to: destination,
      promotion: "q",
    };
    await axios.post(`/api/games/${gameId}/move`, { move });
  };
  useEffect(() => {
    socket.on("move", (fen) => {
      console.log("fen: ", fen);
      setFen(fen);
    });
    socket.on("game_over", (message) => {
      setIsGameOver(true);
      setGameOverMessage(message);
    });
  }, []);
  const { data, isLoading, isError } = useQuery<GameInterface>({
    queryKey: ["game"],
    queryFn: async () => {
      const res = await axios.get<GameInterface>(`/api/games/${gameId}`, {
        withCredentials: true,
      });
      setFen(res.data.fen);
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error occured</p>;
  const boardOrientation = data?.playerBlack == user?._id ? "black" : "white";
  return (
    <div className="w-full max-w-[500px] mx-auto p-4">
      <div className="relative w-full">
        <div className="text-center">
          <ChessBoard
            boardWidth={500}
            position={fen}
            isGameOver={isGameOver}
            onDrop={onDrop}
            boardOrientation={boardOrientation}
          />
          {isGameOver && <p>{gameOverMessage}</p>}
        </div>
      </div>
    </div>
  );
};

export default MultiplayerChessBoard;
