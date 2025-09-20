import { useState, type FormEvent } from "react";
import { Chess, DEFAULT_POSITION } from "chess.js";
import { Button } from "@src/components/Button";
import { Chessboard } from "react-chessboard";
import { Input } from "@src/components/Input";
//Change this into a page
const CustomBoard = () => {
  const [fen, setFen] = useState<string>(DEFAULT_POSITION);
  const [text, setText] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>();
  const handleReset = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFen(DEFAULT_POSITION);
    setText("");
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      //Validate that provided fen is correct
      new Chess(text);
      setFen(text);
      setText("");
    } catch {
      setErrorMessage("Invalid FEN supplied");
    }
  };
  return (
    <div>
      <div className="w-sm  md:w-xl mx-auto">
        <Chessboard position={fen} />
      </div>
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <Input
          onChange={(e) => setText(e.target.value)}
          value={text}
          placeholder="fen"
          className="text-center"
          required={false}
        />
        <Button type="submit">Submit</Button>
        <Button onClick={handleReset}>Reset</Button>
        {errorMessage && <p>{errorMessage}</p>}
      </form>
    </div>
  );
};

export default CustomBoard;
