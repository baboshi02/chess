import { useEffect, useState } from "react";
import chessimage from "../public/Chessboard.png";
import axios from "axios";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useSocket from "../hooks/useSocket";

const Game = ({ player1, gameId }: any) => {
  const navigate = useNavigate();
  const { socket } = useSocket("http://localhost:3000");
  const handleClick = () => {
    socket.emit("join_game", gameId);
    navigate(`/games/${gameId}`);
  };
  return (
    <div onClick={handleClick} className=" p-2 rounded ">
      <img src={chessimage} />
      <p>createdBy: {player1}</p>
      <p>Game id: {gameId}</p>
    </div>
  );
};

const JoinGame = () => {
  const {
    data: games,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["game"],
    queryFn: async () => {
      const res = await axios.get("/api/games", { withCredentials: true });
      return res.data;
    },
  });
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div className="h-screen flex-col overflow-y-scroll   p-2">
      <h1>Available games</h1>
      <div className="sm:grid sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4  gap-2">
        {games.map(({ player1, gameId, createdAt }) => (
          <Game player1={player1} gameId={gameId} createdAt={createdAt} />
        ))}
      </div>
    </div>
  );
};

export default JoinGame;
