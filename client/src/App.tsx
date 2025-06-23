import { Outlet } from "react-router";
import ModifiedChessBoard from "./chessboard";
import SideBar from "./components/SideBar";
const App = () => {
  return (
    <div className="h-screen text-white bg-[#212121] flex">
      <SideBar />
      <div className="grow-4  flex justify-center items-center h-screen">
        <div>
          <h1>Chess Game</h1>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default App;
