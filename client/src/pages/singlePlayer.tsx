import { type Square, type Move, Chess } from "chess.js";
import ChessBoard from "../components/chessboard";
import { useRef, useState } from "react";
import { Button } from "../components/Input";

const SinglePlayer = () => {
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
    <div>
      <ChessBoard
        isGameOver={isGameOver}
        boardWidth={500}
        position={fen}
        onDrop={onDrop}
      />
      {isGameOver && (
        <div>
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

export default SinglePlayer;
