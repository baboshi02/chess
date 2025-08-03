import { Navigate, Outlet } from "react-router";
import SideBar from "./components/SideBar";
import { useContext } from "react";
import { UserContext } from "./context/useContext";
//TODO: Fix bug that user doesn't change when logging out and in.
//TODO: Fix screen is not full, change chess size to be dynamic.
//TODO: Refactor whole frontend starting with the mess that is context.
//TODO: Make it functional on mobile devices.
//TODO: Install shadcnui and make the frontend beautiful
const App = () => {
  const { isAuthenticated } = useContext(UserContext);
  if (isAuthenticated === false) return <Navigate to="/login" />;
  return (
    <div className="h-screen text-white bg-[#212121] flex">
      <SideBar />
      <div className="flex justify-center items-center  flex-grow    ">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
