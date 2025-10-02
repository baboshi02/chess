import { Outlet } from "react-router";
//Refactor this POS

const MultiPlayer = () => {
  return (
    <div className="p-2">
      <p>Multiplayer</p>
      <Outlet />
    </div>
  );
};

export default MultiPlayer;
