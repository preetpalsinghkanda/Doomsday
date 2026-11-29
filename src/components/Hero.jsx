import React from "react";
import doom from "../assets/doom.png";
import thunder from "../assets/thunder.png";
import xmen from "../assets/xmen.png";
import four from "../assets/four.png";
import wakanda from "../assets/wakanda.png";
import avengers from "../assets/avenger.png";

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

      <div className="top-22 z-10 font-bebas uppercase text-5xl  w-full flex items-center justify-evenly absolute">
        {/* avengers */}
        <div className="relative group cursor-pointer">
          <img
            className="absolute inset-0 opacity-0 group-hover:opacity-100 duration-290"
            src={avengers}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-290">
            avengers
          </span>
        </div>

        {/* thumder */}
        <div className="relative group cursor-pointer">
          <img
            className="w-55 absolute inset-0 opacity-0 -top-2 group-hover:opacity-100 duration-290"
            src={thunder}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-290">
            Thunderbolts
          </span>
        </div>

        {/* x-men  */}
        <div className="relative group cursor-pointer">
          <img
            className=" h-full w-full absolute inset-0 opacity-0 -top-2 group-hover:opacity-100 duration-290"
            src={xmen}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-290">
            X-men
          </span>
        </div>

        {/* fantastic four  */}
        <div className="relative group cursor-pointer ">
          <img
            className="inset-0 absolute  opacity-0 group-hover:opacity-100 duration-290 -top-6"
            src={four}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-290">
            Fantastic Four
          </span>
        </div>
        {/* Wakandans */}
        <div className="relative group cursor-pointer">
          <img
            className="inset-0 opacity-0 absolute group-hover:opacity-100 -top-3 duration-290 "
            src={wakanda}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-290">
            Wakandans
          </span>
        </div>
      </div>

      <span className="text-[clamp(80px,30vw,450px)] z-2   mx-auto  font-bebas uppercase">
        Doomsday
      </span>
      <div className="rounded-full top-40 h-110 w-110 absolute bg-[#002e14]"></div>
      <div className="absolute doomAnimate z-3 top-50">
        <img className="h-200" src={doom} alt="" />
      </div>
    </div>
  );
};

export default Hero;
