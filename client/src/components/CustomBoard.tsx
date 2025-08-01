import { useState, type FormEvent } from "react";
import { DEFAULT_POSITION } from "chess.js";
import { Button } from "./Button";
import { Chessboard } from "react-chessboard";
import { Input } from "./Input";
const CustomBoard = () => {
  const [fen, setFen] = useState(DEFAULT_POSITION);
  const [text, setText] = useState<string>("");
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFen(text);
    setText("");
  };
  return (
    <div className="h-screen bg-black">
      <Chessboard boardWidth={500} position={fen} />
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <Input onChange={(e) => setText(e.target.value)} value={text} />
        <Button className="bg-gray-200" type="submit">
          Submit
        </Button>
        <Button
          onClick={() => setFen(DEFAULT_POSITION)}
          className="bg-gray-200"
        >
          Reset
        </Button>
      </form>
    </div>
  );
};

export default CustomBoard;
