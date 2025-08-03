import { Routes, Route } from "react-router";
import App from "../App";
import MultiPlayer from "../pages/MultiPlayer";
import MultiplayerIndex from "./MultiplayerIndex";
import AvailableGames from "../pages/AvailableGames";
import CreateGame from "../pages/CreateGame";
import GamesJoined from "../pages/GamesJoined";
import SignIn from "../pages/SignIn";
import LogIn from "../pages/LogIn";
import NotFound from "../pages/NotFound";
import { ROUTES } from "../constants/routes";
import MultiplayerChessBoard from "../pages/MultiplayerChessBoard";
import SinglePlayerChessBoard from "../pages/singlePlayer";
import Puzzles from "./Puzzles";
import Index from "./Index";
import CustomBoard from "./CustomBoard";
//extract this out to workspace folder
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
          <Route path={ROUTES.AVAILABLEGAMES} element={<AvailableGames />} />
          <Route path={ROUTES.CREATEGAME} element={<CreateGame />} />
          <Route path={ROUTES.GAME} element={<MultiplayerChessBoard />} />
        </Route>
        <Route path={ROUTES.CURRENT_GAMES} element={<GamesJoined />} />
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
