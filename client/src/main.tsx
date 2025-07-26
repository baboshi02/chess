import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import SignIn from "./pages/SignIn.tsx";
import LogIn from "./pages/LogIn.tsx";
import UserContextProvider from "./context/useContext.tsx";
import AvailableGames from "./pages/AvailableGames.tsx";
import CreateGame from "./pages/CreateGame.tsx";
import NotFound from "./pages/NotFound.tsx";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import MultiPlayerGame from "./pages/MultiPlayerGame.tsx";
import SinglePlayer from "./pages/singlePlayer.tsx";
import JoinedGames from "./pages/GamesJoined.tsx";
import MultiPlayer from "./pages/MultiPlayer.tsx";
import MultiplayerIndex from "./components/MultiplayerIndex.tsx";

//TODO: Migrate to react query
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserContextProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<h1> Choose the game mode you want</h1>} />
              <Route path="/single_player" element={<SinglePlayer />} />
              <Route path="/multiplayer" element={<MultiPlayer />}>
                <Route index element={<MultiplayerIndex />} />
                <Route
                  path="/multiplayer/available_games"
                  element={<AvailableGames />}
                />
                <Route
                  path="/multiplayer/create_game"
                  element={<CreateGame />}
                />
                <Route path="/multiplayer/:id" element={<MultiPlayerGame />} />
              </Route>
              <Route path="/current_games" element={<JoinedGames />} />
              <Route
                path="/puzzles"
                element={<h1> puzzles to be added soon</h1>}
              />
            </Route>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </UserContextProvider>
  </StrictMode>,
);
