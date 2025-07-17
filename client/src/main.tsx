import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import ChessBoard from "./components/chessboard.tsx";
import SignIn from "./pages/SignIn.tsx";
import LogIn from "./pages/LogIn.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import UserContextProvider from "./context/useContext.tsx";
import JoinGame from "./pages/JoinGame.tsx";
import CreateGame from "./pages/CreateGame.tsx";
import NotFound from "./pages/NotFound.tsx";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Game from "./pages/game.tsx";

//TODO: Migrate to react query
const queryClient=new QueryClient()
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserContextProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<h1> Choose the game mode you want</h1>} />
              <Route
                path="/single_player"
                element={<ChessBoard boardWidth={500} />}
              />
              <Route path="/join_game" element={<JoinGame />} />
              <Route path="/create_game" element={<CreateGame />} />
              <Route
                path="/puzzles"
                element={<h1> puzzles to be added soon</h1>}
              />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/games/:id" element={<Game />} />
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
