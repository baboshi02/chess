import React, { createContext, useState } from "react";

const UserContext = createContext(null);
const UserContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<null | string>(null);
  return <UserContext.Provider>{children}</UserContext.Provider>;
};

export default UserContextProvider;
