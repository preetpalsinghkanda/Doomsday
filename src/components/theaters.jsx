import React from "react";
import a_logo from "../assets/a_logo.png";
import dr_doom from "../assets/dooom.png";

const theaters = () => {
  return (
    <div className=" my-80 flex items-center justify-center flex-col relative">
      <img className="h-70 absolute right-60 -top-53" src={dr_doom} alt="" />
      <h6 className="font-milk text-2xl tracking-[7px] text-[#515151]">
        in theaters
      </h6>
      <div
        className="text flex leading-none 
       items-center justify-center font-bebas uppercase"
      >
        <img className="h-70" src={a_logo} alt="" />
        <div>
          <h3 className="text-[14rem]">doomsday</h3>
          <div className="font-bebas flex justify-between text-4xl tracking-[2px] px-3">
            <span>Dec 18</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default theaters;
