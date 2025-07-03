import { Navigate, Outlet } from "react-router";
import SideBar from "./components/SideBar";
import { useContext } from "react";
import { UserContext } from "./context/useContext";
const App = () => {
  const { user, isAuthenticated } = useContext(UserContext)!;
  if (isAuthenticated === false) return <Navigate to="/signin" />;
  return (
    <div className="h-screen text-white bg-[#212121] flex">
      <SideBar />
      <div>{user && <h1>Hello {user.firstName}</h1>}</div>
      <div className="grow-4  flex justify-center items-center h-screen">
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default App;
