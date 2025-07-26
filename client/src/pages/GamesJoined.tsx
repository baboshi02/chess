import { useQuery } from "@tanstack/react-query";
import GameCard from "../components/GameCard";
import axios from "axios";

const GamesJoined = () => {
  const {
    data: games,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["game"],
    queryFn: async () => {
      const res = await axios.get("/api/games/joined", {
        withCredentials: true,
      });
      return res.data;
    },
  });
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div className="h-screen flex-col overflow-y-scroll   p-2">
      <h1>Joined games</h1>
      <div className="sm:grid sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4  gap-2">
        {games.map(({ player1, gameId }) => (
          <GameCard player1={player1} gameId={gameId} action="rejoin" />
        ))}
      </div>
    </div>
  );
};

export default GamesJoined;
