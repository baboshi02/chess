import { Navigate, Outlet } from "react-router";
import SideBar from "@components/SideBar";
import { useContext } from "react";
import { UserContext } from "@src/context/useContext";
import MobileSideBar from "./components/MobileSideBar";
//TODO: Fix screen is not full, change chess size to be dynamic.
//TODO: Insert the styling of dynamic chessboard inside the chessboard component itself.
//TODO: Make it functional on mobile devices.
//TODO: Install shadcnui and make the frontend beautiful
//TODO: There is an error when viewing available games that says games . mop is not a function
const App = () => {
  const { isAuthenticated } = useContext(UserContext);
  if (isAuthenticated === false) return <Navigate to="/login" />;
  return (
    <div className="h-screen text-white bg-[#212121] flex flex-col sm:flex-row">
      <SideBar />
      <MobileSideBar />
      <div className="flex justify-center items-center p-2  flex-grow    ">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
