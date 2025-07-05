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
      <div className="flex justify-center items-center  flex-grow relative   ">
        {user && (
          <h1 className="absolute top-2 left-2">Hello {user.firstName}</h1>
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default App;
