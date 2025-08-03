import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";
import type UserInterface from "../interfaces/user";
import axios from "axios";
//Migrate to react query
interface UserContextInterface {
  user: UserInterface | null;
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
  setUser: Dispatch<SetStateAction<UserInterface | null>>;
}

export const UserContext = createContext<UserContextInterface>({
  user: null,
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  setUser: () => {},
});

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuthenticationAndFetchUser = async () => {
      try {
        const res = await axios.get("/api/users/me", {
          withCredentials: true,
        });
        setUser(res.data);
        setIsAuthenticated(true);
      } catch (err: any) {
        console.error("Authentication check failed:", err);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuthenticationAndFetchUser();
  }, []);

  const value = { user, isAuthenticated, setIsAuthenticated, setUser };

  if (isLoading) {
    return <div>Loading authentication...</div>;
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
