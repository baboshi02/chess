import { useState } from "react";
import ButtonDown from "./ButtonDown";
import ButtonUp from "./ButtonUp";
const MobileSideBar = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <div className="sm:hidden ">
      <button
        className=" self-start z-30 relative"
        onClick={() => setIsEnabled((prev) => !prev)}
      >
        {isEnabled ? <ButtonUp /> : <ButtonDown />}
      </button>
      {isEnabled && (
        <div className="flex  flex-col justify-center items-center sm-hidden text-3xl text-red-500 absolute top-0 right-0 left-0 bottom-0 bg-black z-10 ">
          <p>foo</p>
          <p>bar</p>
          <p> baz</p>
        </div>
      )}
    </div>
  );
};

export default MobileSideBar;
