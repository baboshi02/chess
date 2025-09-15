import { type Square, Chess } from "chess.js";
import ChessBoard from "@src/components/chessboard";
import { useRef, useState } from "react";
import { Button } from "@src/components/Button";
import { Chessboard } from "react-chessboard";

const SinglePlayerChessBoard = () => {
  const chessRef = useRef(new Chess());
  const chess = chessRef.current;
  const [isGameOver, setIsGameOver] = useState(false);
  const [fen, setFen] = useState(chess.fen());
  const onDrop = (source: Square, destination: Square) => {
    const makeRandomMove = () => {
      const moves = chess.moves();
      const randomMove = moves[Math.floor(Math.random() * moves.length)];
      chess.move(randomMove);
    };
    const moveMade = {
      from: source,
      to: destination,
      promotion: "q",
    };
    chess.move(moveMade);
    if (chess.isGameOver()) {
      setIsGameOver(true);
      setFen(chess.fen());
      return;
    }
    makeRandomMove();
    setFen(chess.fen());
  };
  return (
    <div className=" min-w-[250px] w-full max-w-[500px]">
      <div className="min-w-[250px] w-full max-w-[500px]">
        <ChessBoard fen={fen} isGameOver={isGameOver} onDrop={onDrop}  />
      </div>
      {isGameOver && (
        <div className="text-center">
          <p>Game over</p>
          <Button
            onClick={() => {
              chess.reset();
              (setIsGameOver(false), setFen(chess.fen()));
            }}
          >
            Restart
          </Button>
        </div>
      )}
    </div>
  );
};

export default SinglePlayerChessBoard;
