import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import UserContextProvider from "./context/useContext.tsx";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import AppRoutes from "./components/MyRoutes.tsx";
import "./styles.css";

//TODO: Migrate to react query
//TODO: Make sockets to have its own context
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserContextProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </UserContextProvider>
  </StrictMode>,
);
