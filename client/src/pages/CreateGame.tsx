import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import socket from "@src/socket/socket";

const CreateGame = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  useEffect(() => {
    socket.on("game_joined", (id) => {
      setMessage(`player ${id} joined...`);
      navigate(`/multiplayer/${id}`);
    });
    return () => {
      socket.off("game_joined");
    };
  }, []);
  return (
    <div>
      <p>Waiting for player to join...</p>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateGame;
