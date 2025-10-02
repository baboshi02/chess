import { Link, useNavigate } from "react-router";
import { Button } from "@src/components/Button";
import axios from "axios";
import socket from "@src/socket/socket";
import { ROUTES } from "@src/routes/MyRoutes";
import { useState } from "react";

const MultiplayerIndex = () => {
  const navigate = useNavigate();
  const [isError, setIsError] = useState(false);
  const handleCreateGame = async () => {
    try {
      const res = await axios.post<string>("/api/games", undefined, {
        withCredentials: true,
      });
      const gameId = res.data;
      //I am emitting create_game with game id to join socket room
      socket.emit("create_game", gameId);
      navigate(ROUTES.CREATEGAME);
    } catch (e) {
      if (axios.isAxiosError(e)) {
        if (e.response && e.response.status === 409) {
          console.warn(
            "Conflict (409): Game creation failed, perhaps a game already exists or there's a unique constraint violation.",
          );
          setIsError(true);
        } else {
          console.error("An API error occurred:", e.message);
        }
      } else {
        console.error("An unexpected error occurred:", e);
      }
    }
  };
  const handleResignGame = async () => {
    try {
      await axios.put("/api/resign");
    } catch (e) {
      console.error(e);
    }
  };
  const handleJoinGame = () => {
    navigate(ROUTES.AVAILABLEGAMES);
  };
  return (
    <div>
      {!isError ? (
        <>
          <Button onClick={handleJoinGame}>Join Game</Button>
          <Button onClick={handleCreateGame}>Create Game</Button>
          <Link to={ROUTES.CURRENT_GAMES}>
            <Button>Games Joined</Button>
          </Link>
        </>
      ) : (
        <>
          <p>
            You already joined a game are you sure you want to create another?
          </p>
          <Button
            onClick={() => {
              handleResignGame();
              handleJoinGame();
            }}
          >
            Yes
          </Button>
        </>
      )}
    </div>
  );
};

export default MultiplayerIndex;
