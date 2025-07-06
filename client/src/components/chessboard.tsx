import { useRef, useState, useReducer } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import type { ChessboardProps } from "react-chessboard/dist/chessboard/types";
import chessSound from "../public/chess_sound.mp4";

interface Move {
  from: Square;
  to: Square;
  promotion?: string;
}

const reducer = (state: Chess, action) => {
  return state;
};
const ModifiedChessBoard = (ChessBoardProps?: ChessboardProps) => {
  const [state, dispatch] = useReducer(reducer, { game: new Chess() });
  const [game, setGame] = useState(new Chess());
  const [isGameOver, setIsGameOver] = useState(false);
  const audioRef = useRef(null);

  const makeAMove = (move: Move, gameCopy: Chess) => {
    return gameCopy.move(move);
  };

  const randomMove = (gameCopy: Chess) => {
    const availableMoves = gameCopy.moves();
    return gameCopy.move(
      availableMoves[Math.floor(Math.random() * availableMoves.length)],
    );
  };
  const playChessSound = () => {
    audioRef.current?.play();
  };

  const onDrop = (sourceSquare: Square, targetSquare: Square) => {
    if (isGameOver) return;
    //Create copy of the chess game and set it to the game state later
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
    playChessSound();
    return true;
  };

  return (
    <div>
      <audio src={chessSound} ref={audioRef} />
      <Chessboard
        position={game.fen()}
        onPieceDrop={onDrop}
        {...ChessBoardProps}
      />
      {isGameOver && <div>Game Over</div>}
      {isGameOver && (
        <button
          className="  rounded-2xl p-2 hover:cursor-pointer hover:bg-red-500 "
          onClick={() => {
            setGame(new Chess());
            setIsGameOver(false);
          }}
        >
          restart
        </button>
      )}
    </div>
  );
};
export default ModifiedChessBoard;
