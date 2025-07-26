import { Routes, Route } from "react-router";
import App from "../App";
import SinglePlayer from "../pages/singlePlayer";
import MultiPlayer from "../pages/MultiPlayer";
import MultiplayerIndex from "./MultiplayerIndex";
import AvailableGames from "../pages/AvailableGames";
import CreateGame from "../pages/CreateGame";
import MultiPlayerGame from "../pages/MultiPlayerGame";
import GamesJoined from "../pages/GamesJoined";
import SignIn from "../pages/SignIn";
import LogIn from "../pages/LogIn";
import NotFound from "../pages/NotFound";
import { ROUTES } from "../constants/routes";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<App />}>
        <Route index element={<h1> Choose the game mode you want</h1>} />
        <Route path={ROUTES.SINGLEPLAYER} element={<SinglePlayer />} />
        <Route path={ROUTES.MULTIPLAYER} element={<MultiPlayer />}>
          <Route index element={<MultiplayerIndex />} />
          <Route path={ROUTES.AVAILABLEGAMES} element={<AvailableGames />} />
          <Route path={ROUTES.CREATEGAME} element={<CreateGame />} />
          <Route path={ROUTES.GAME} element={<MultiPlayerGame />} />
        </Route>
        <Route path={ROUTES.CURRENT_GAMES} element={<GamesJoined />} />
        <Route
          path={ROUTES.PUZZLES}
          element={<h1> puzzles to be added soon</h1>}
        />
      </Route>
      <Route path={ROUTES.SIGNIN} element={<SignIn />} />
      <Route path={ROUTES.LOGIN} element={<LogIn />} />
      <Route path={ROUTES.WILDCARD} element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
