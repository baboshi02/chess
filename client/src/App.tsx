import { Navigate, Outlet } from "react-router";
import SideBar from "@components/SideBar";
import { useContext } from "react";
import { UserContext } from "@src/context/useContext";
//TODO: Fix screen is not full, change chess size to be dynamic.
//TODO: Make it functional on mobile devices.
//TODO: Install shadcnui and make the frontend beautiful
const App = () => {
  const { isAuthenticated } = useContext(UserContext);
  if (isAuthenticated === false) return <Navigate to="/login" />;
  return (
    <div className="h-screen text-white bg-[#212121] sm:flex">
      <SideBar />
      <div className="flex justify-center items-center  flex-grow    ">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
