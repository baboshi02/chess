import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type JSX,
  type SetStateAction,
} from "react";
import type User from "../interfaces/user";

interface UserContextInterface {
  user: User | null;
  isAuthenticated: boolean | null;
  setIsAuthenticated: Dispatch<SetStateAction<boolean | null>>;
}
export const UserContext = createContext<UserContextInterface | null>(null);

const UserContextProvider = ({ children }: { children: JSX.Element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    try {
      const checkAuthentication = async () => {
        const res = await fetch("http://localhost:3000/user", {
          credentials: "include",
        });
        if (res.status >= 400) return setIsAuthenticated(false);
        setIsAuthenticated(true);
      };
      checkAuthentication();
    } catch (err: any) {
      console.log(err);
    }
  }, []);
  useEffect(() => {
    if (!isAuthenticated) setUser(null);
    else {
      fetch("http://localhost:3000/user", { credentials: "include" })
        .then((res) => res.json())
        .then((data) => setUser(data.user));
    }
  }, [isAuthenticated]);
  const value = { user, isAuthenticated, setIsAuthenticated };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
