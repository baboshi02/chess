import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import GameCard from "@src/components/GameCard";
import type GameInterface from "@src/interfaces/game";

const AvailableGames = () => {
  const {
    data: games,
    isLoading,
    isError,
  } = useQuery<GameInterface[]>({
    queryKey: ["game"],
    queryFn: async () => {
      const res = await axios.get("/api/games/available", {
        withCredentials: true,
      });
      return res.data;
    },
  });
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div className="h-screen flex-col overflow-y-scroll   p-2">
      <h1>Available games</h1>
      <div className="sm:grid sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4  gap-2">
        {games?.map(({ player1, _id }) => (
          <GameCard player1={player1} gameId={_id} action="join" />
        ))}
      </div>
    </div>
  );
};

export default AvailableGames;
