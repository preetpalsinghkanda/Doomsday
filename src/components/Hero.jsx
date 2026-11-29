import React from "react";
import doom from "../assets/doom.png";
import thunder from "../assets/thunder.png";

const Hero = () => {
  return (
    <div className="text-white  relative  flex flex-col items-center justify-center">
      <div className="uppercase px-22 absolute top-2 font-milk flex  w-full items-center justify-between">
        <div className="flex gap-2   ">
          <span className="border-2 px-5 text-sm rounded-full flex items-center justify-center py-1">
            Action
          </span>
          <span
            className="border-2 px-5 text-sm rounded-full
          flex items-center justify-center py-1"
          >
            Sci-fi
          </span>
        </div>
        <div className="text-xs ">Release &bull; Dec 18,2026 &bull;</div>
      </div>

      <div className="top-22 font-bebas uppercase text-5xl  w-full flex items-center justify-evenly absolute">
        <span>avengers</span>
        <div className="">
          {/* <img className="w-55" src={thunder} alt="" /> */}
          <span>Thunderbolts</span>
        </div>
        <span>X-men</span>
        <span>Fantastic Four</span>
        <span>Wakandans</span>
      </div>

      <span className="text-[clamp(80px,30vw,450px)] z-2   mx-auto  font-bebas uppercase">
        Doomsday
      </span>
      <div className="rounded-full top-40 h-110 w-110 absolute bg-[#002e14]"></div>
      <div className="absolute z-3 top-50">
        <img className="h-200" src={doom} alt="" />
      </div>
    </div>
  );
};

export default Hero;
