import { useEffect, useState } from "react";
import { Button } from "../components/Input";
import axios from "axios";
import useSocket from "../hooks/useSocket";
import { io } from "socket.io-client";

const CreateGame = () => {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const socket = io("http://localhost:3000");
    socket.on("game_joined", (id) => {
      console.log("game joined");
      setMessage(`player ${id} joined...`);
    });
    return () => {
      socket.off("game_joined");
    };
  }, []);
  const handleClick = async () => {
    try {
      const res = await axios.post("/api/games", undefined, {
        withCredentials: true,
      });
      const gameId = res.data;
      socket.emit("create_game", gameId);
      setMessage(
        `Game created with id:${gameId} Waiting for player to join...`,
      );
    } catch (error) {
      console.error(error);
      setMessage("There seems to be an error");
    }
  };
  return (
    <div>
      <Button
        onClick={(e) => {
          e.preventDefault();
          handleClick();
        }}
      >
        Create Game
      </Button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateGame;
