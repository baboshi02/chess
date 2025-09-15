import { Routes, Route } from "react-router";

import App from "@src/App";
import MultiPlayer from "@src/pages/MultiPlayer";
import MultiplayerIndex from "@src/pages/MultiplayerIndex";
import AvailableGames from "@src/pages/AvailableGames";
import CreateGame from "@src/pages/CreateGame";
import GamesJoined from "@src/pages/GamesJoined";
import SignIn from "@src/pages/SignIn";
import LogIn from "@src/pages/LogIn";
import NotFound from "@src/pages/NotFound";
import MultiplayerChessBoard from "@src/pages/MultiplayerChessBoard";
import SinglePlayerChessBoard from "@src/pages/singlePlayer";
import Puzzles from "@src/pages/Puzzles";
import Index from "@src/pages/Index";
import CustomBoard from "@src/pages/CustomBoard";
//extract this out to workspace folder
export const ROUTES = {
  HOME: "/",
  SINGLEPLAYER: "/single-player",
  MULTIPLAYER: "/multiplayer",
  AVAILABLEGAMES: "/multiplayer/available-games",
  CREATEGAME: "/multiplayer/create-game",
  GAME: "/multiplayer/:gameId",
  CURRENT_GAMES: "/multiplayer/current-games",
  PUZZLES: "/puzzles",
  SIGNIN: "/signin",
  LOGIN: "/login",
  WILDCARD: "/*",
  CUSTOMBOARD: "/custom",
};
const AppRoutes = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<App />}>
        <Route index element={<Index />} />
        <Route
          path={ROUTES.SINGLEPLAYER}
          element={<SinglePlayerChessBoard />}
        />
        <Route path={ROUTES.MULTIPLAYER} element={<MultiPlayer />}>
          <Route index element={<MultiplayerIndex />} />
        <Route path={ROUTES.CURRENT_GAMES} element={<GamesJoined />} />
          <Route path={ROUTES.AVAILABLEGAMES} element={<AvailableGames />} />
          <Route path={ROUTES.CREATEGAME} element={<CreateGame />} />
          <Route path={ROUTES.GAME} element={<MultiplayerChessBoard />} />
        </Route>
        <Route path={ROUTES.PUZZLES} element={<Puzzles />} />
        <Route path={ROUTES.CUSTOMBOARD} element={<CustomBoard />} />
      </Route>
      <Route path={ROUTES.SIGNIN} element={<SignIn />} />
      <Route path={ROUTES.LOGIN} element={<LogIn />} />
      <Route path={ROUTES.WILDCARD} element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
