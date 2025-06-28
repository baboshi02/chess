import { Link, Outlet } from "react-router";
import SideBar from "./components/SideBar";
const App = () => {
  return (
    <div className="h-screen text-white bg-[#212121] flex">
      <SideBar />
      <h1>Hello User</h1>
      <br />
      <Link to="/signin">Sign in</Link>
      <div className="grow-4  flex justify-center items-center h-screen">
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default App;
