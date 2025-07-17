import { Navigate, Outlet } from "react-router";
import SideBar from "./components/SideBar";
import { useContext } from "react";
import { UserContext } from "./context/useContext";
const App = () => {
  const { user, isAuthenticated } = useContext(UserContext)!;
  if (isAuthenticated === false) return <Navigate to="/login" />;

  return (
    <div className="h-screen text-white bg-[#212121] flex">
      {!user ? (
        <p>Loading...</p>
      ) : (
        <>
          <SideBar />
          <div className="flex justify-center items-center  flex-grow    ">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default App;
