import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type JSX,
  type SetStateAction,
} from "react";
import type User from "../interfaces/user";
import axios from "axios";

interface UserContextInterface {
  user: User | null;
  isAuthenticated: boolean | null;
  setIsAuthenticated: Dispatch<SetStateAction<boolean | null>>;
  [key: string]: any;
}
export const UserContext = createContext<UserContextInterface | null>(null);

const UserContextProvider = ({ children }: { children: JSX.Element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        await axios.get("http://localhost:3000/users/me", {
          withCredentials: true,
        });
        setIsAuthenticated(true);
      } catch (err: any) {
        setIsAuthenticated(false);
        console.error(err);
      }
    };
    checkAuthentication();
  }, []);
  useEffect(() => {
    if (!isAuthenticated) setUser(null);
    else {
      axios
        .get("http://localhost:3000/users/me", { withCredentials: true })
        .then((res) => setUser(res.data.user))
        .catch((err) => {
          console.error(err);
        });
    }
  }, [isAuthenticated]);
  const value = { user, isAuthenticated, setIsAuthenticated };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
