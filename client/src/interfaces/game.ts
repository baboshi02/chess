type Status = "pending" | "in_progress" | "finished";
type Result = "white_won" | "black_won" | "draw";

export default interface GameInterface {
  _id: string;
  player1: string;
  player2: string | null;
  playerTurn: string;
  playerWhite: string;
  playerBlack: string;
  status: Status;
  result: Result | null;
  fen: string;
  moves: [string];
}
