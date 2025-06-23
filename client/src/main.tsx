import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import ModifiedChessBoard from "./chessboard.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<h1> Choose the game mode you want</h1>} />
          <Route
            path="/single_player"
            element={<ModifiedChessBoard boardWidth={500} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
