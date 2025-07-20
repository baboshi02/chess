import { useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import type { ChessboardProps } from "react-chessboard/dist/chessboard/types";
import chessSound from "../public/chess_sound.mp4";

interface Props extends ChessboardProps {
  onDrop: (from: Square, destination: Square) => void;
}
const ChessBoard = (chessBoardProps: Props) => {
  const { onDrop, ...restProps } = chessBoardProps;
  const audioRef = useRef(null);
  return (
    <>
      <audio src={chessSound} ref={audioRef} />
      <Chessboard
        onPieceDrop={(source, destination) => {
          try {
            onDrop(source, destination);
            audioRef.current?.play();
          } catch (error) {
            console.error(error);
          }
        }}
        {...restProps}
      />
    </>
  );
};
export default ChessBoard;
