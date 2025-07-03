import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import ModifiedChessBoard from "./components/chessboard.tsx";
import Messaging from "./pages/messaging.tsx";
import Multiplayer from "./pages/Multiplayer.tsx";
import SignIn from "./pages/SignIn.tsx";
import LogIn from "./pages/LogIn.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import UserContextProvider from "./context/useContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<h1> Choose the game mode you want</h1>} />
            <Route
              path="/single_player"
              element={<ModifiedChessBoard boardWidth={500} />}
            />
            <Route path="/multiplayer" element={<Multiplayer />} />
            <Route
              path="/puzzles"
              element={<h1> puzzles to be added soon</h1>}
            />
            <Route path="/message" element={<Messaging />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/login" element={<LogIn />} />
        </Routes>
      </BrowserRouter>
    </UserContextProvider>
  </StrictMode>,
);
