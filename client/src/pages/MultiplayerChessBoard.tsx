import { useParams } from "react-router";
import ChessBoard from "../components/chessboard";
import { DEFAULT_POSITION, type Square } from "chess.js";
import { useContext, useEffect, useState } from "react";
import socket from "../socket/socket";
import axios from "axios";
import type GameInterface from "../interfaces/game";
import { UserContext } from "../context/useContext";
//TODO: Change game joining and game creating logic to http in place of socket io
//TODO: Refactor fetching datato react query
const MultiplayerChessBoard = () => {
  const { user } = useContext(UserContext)!;
  const { gameId } = useParams();
  const [fen, setFen] = useState(DEFAULT_POSITION);
  const [orientation, setOrientation] = useState<"white" | "black">("white");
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
    const fetchData = async () => {
      try {
        const res = await axios.get<GameInterface>(
          `/api/games/${gameId}/position`,
          {
            withCredentials: true,
          },
        );
        setFen(res.data.fen);
        if (res.data.playerWhite == user?._id) {
          setOrientation("white");
        } else if (res.data.playerBlack == user?._id) {
          setOrientation("black");
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
    socket.on("move", (fen) => {
      console.log("fen: ", fen);
      setFen(fen);
    });
    socket.on("game_over", (message) => {
      setIsGameOver(true);
      setGameOverMessage(message);
    });
  }, []);
  return (
    <div className="text-center">
      <ChessBoard
        boardWidth={500}
        position={fen}
        isGameOver={isGameOver}
        onDrop={onDrop}
        boardOrientation={orientation}
      />
      {isGameOver && <p>{gameOverMessage}</p>}
    </div>
  );
};

export default MultiplayerChessBoard;
