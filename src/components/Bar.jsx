import React from "react";
import doom from "../assets/doom_logo.png";
import drDoom from "../assets/drDoom.png";

const Bar = () => {
  return (
    <div className="overflow-hidden  mb-40 -rotate-3 z-40  bg-[#012722] w-full  border-white ">
      <div className="flex w-max barAnimate">
        {[1, 2].map((x) => (
          <div key={x} className="flex items-center shrink-0 gap-6 py-2 pr-6">
            {Array.from({ length: 32 }).map((_, y) => (
              <img className="h-12 shrink-0 w-auto" src={doom} alt="" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bar;
