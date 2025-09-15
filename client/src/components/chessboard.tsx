import { useRef } from "react";
import { type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import type { ChessboardProps } from "react-chessboard/dist/chessboard/types";
import chessSound from "../public/chess_sound.mp4";

interface Props extends ChessboardProps {
  onDrop: (from: Square, destination: Square) => void;
  isGameOver: boolean;
  fen:string
}
const ChessBoard = (chessBoardProps: Props) => {
  const { onDrop, isGameOver,fen, ...restProps } = chessBoardProps;
  const audioRef = useRef(null);
  return (
    <>
      <audio src={chessSound} ref={audioRef} />
      <Chessboard
      position={fen}
        onPieceDrop={(source, destination, _) => {
          try {
            if (isGameOver) return false;
            onDrop(source, destination);
            audioRef.current?.play();
            return true;
          } catch (error) {
            console.error(error);
            return false;
          }
        }}
        {...restProps}
      />
    </>
  );
};
export default ChessBoard;
