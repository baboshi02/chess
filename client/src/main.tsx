import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import UserContextProvider from "@src/context/useContext.tsx";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import AppRoutes from "@src/routes/MyRoutes";
import "@src/styles.css";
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
