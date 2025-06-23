import { useState } from "react";
import { Chess, type Square, type Piece } from "chess.js";
import { Chessboard } from "react-chessboard";
import type { ChessboardProps } from "react-chessboard/dist/chessboard/types";

interface Move {
  from: Square;
  to: Square;
  promotion?: string;
}
const ModifiedChessBoard = (ChessBoardProps?: ChessboardProps) => {
  const [game, setGame] = useState(new Chess());
  const [isGameOver, setIsGameOver] = useState(false);

  const makeAMove = (move: Move, gameCopy: Chess) => {
    // Return the Move if valid or null if not
    return gameCopy.move(move);
  };

  const randomMove = (gameCopy: Chess) => {
    const availableMoves = gameCopy.moves();
    return gameCopy.move(
      availableMoves[Math.floor(Math.random() * availableMoves.length)],
    );
  };

  const onDrop = (sourceSquare: Square, targetSquare: Square) => {
    if (isGameOver) return;
    const gameCopy: Chess = Object.create(Object.getPrototypeOf(game));
    Object.assign(gameCopy, game);
    const playerMove = makeAMove(
      {
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      },
      gameCopy,
    );
    //For every player move we must check if the move is valid then check if the game is over
    if (!playerMove) return false;
    if (gameCopy.isGameOver()) {
      setIsGameOver(true);
      return false;
    }
    const compMove = randomMove(gameCopy);
    //For every comp move we must check if the move is valid then check if the game is over
    if (!compMove) return false;
    if (gameCopy.isGameOver()) {
      setIsGameOver(true);
      return false;
    }
    setGame(gameCopy);
    return true;
  };

  return (
    <>
      <Chessboard
        position={game.fen()}
        onPieceDrop={onDrop}
        {...ChessBoardProps}
      />
      {isGameOver && <div> Sorry game is over</div>}
      {isGameOver && (
        <button
          className="bg-red-200 rounded-2xl p-2 hover:cursor-pointer hover:bg-red-500 "
          onClick={() => {
            setGame(new Chess());
            setIsGameOver(false);
          }}
        >
          restart
        </button>
      )}
    </>
  );
};
export default ModifiedChessBoard;
