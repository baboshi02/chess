import { useQuery } from "@tanstack/react-query";
import GameCard from "@src/components/GameCard";
import axios from "axios";
import type GameInterface from "@src/interfaces/game";

const GamesJoined = () => {
  const {
    data: games,
    isLoading,
    isError,
  } = useQuery<GameInterface[]>({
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
        {games?.map(({ player1, _id }) => (
          <GameCard player1={player1} gameId={_id} action="rejoin" />
        ))}
      </div>
    </div>
  );
};

export default GamesJoined;
