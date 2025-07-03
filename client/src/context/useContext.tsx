import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type JSX,
  type SetStateAction,
} from "react";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  [key: string]: any;
}

interface UserContextInterface {
  user: User | null;
  isAuthenticated: boolean | null;
  setIsAuthenticated: Dispatch<SetStateAction<boolean | null>>;
  setUser: Dispatch<SetStateAction<User | null>>;
}
export const UserContext = createContext<UserContextInterface | null>(null);

const UserContextProvider = ({ children }: { children: JSX.Element }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const checkAuthentication = async () => {
    const res = await fetch("http://localhost:3000/user", {
      credentials: "include",
    });
    if (res.status >= 400) return setIsAuthenticated(false);
    const data = await res.json();
    setUser(data);
    setIsAuthenticated(true);
  };

  useEffect(() => {
    try {
      checkAuthentication();
    } catch (err: any) {
      console.log(err);
    }
  }, []);
  const value = { user, setUser, isAuthenticated, setIsAuthenticated };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
