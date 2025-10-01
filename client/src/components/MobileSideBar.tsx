import { useState } from "react";
import ButtonDown from "./ButtonDown";
import ButtonUp from "./ButtonUp";
const MobileSideBar = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <div className="sm:hidden">
      <button
        className="   self-start"
        onClick={() => setIsEnabled((prev) => !prev)}
      >
        {isEnabled ? <ButtonUp /> : <ButtonDown />}
      </button>

      <div className="flex flex-col sm-hidden text-3xl text-red-500">
        Mobile side bar
      </div>
    </div>
  );
};

export default MobileSideBar;
