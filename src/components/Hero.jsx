import React from "react";
import doom from "../assets/doom.png";
import thunder from "../assets/thunder.png";
import xmen from "../assets/xmen.png";
import four from "../assets/four.png";
import wakanda from "../assets/wakanda.png";
import avengers from "../assets/avenger.png";
import doom_logo from "../assets/doom_logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationArrow } from "@fortawesome/free-solid-svg-icons";
import Bar from "./Bar";

const Hero = () => {
  return (
    <div className="text-white  bg-black  relative  flex flex-col items-center justify-center">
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
            className="absolute inset-0 opacity-0 group-hover:opacity-100 duration-500"
            src={avengers}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-500">
            avengers
          </span>
        </div>

        {/* thumder */}
        <div className="relative group cursor-pointer">
          <img
            className="w-55 absolute inset-0 opacity-0 -top-2 group-hover:opacity-100 duration-500"
            src={thunder}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-500">
            Thunderbolts
          </span>
        </div>

        {/* x-men  */}
        <div className="relative group cursor-pointer">
          <img
            className=" h-full w-full absolute inset-0 opacity-0 -top-2 group-hover:opacity-100 duration-500"
            src={xmen}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-500">
            X-men
          </span>
        </div>

        {/* fantastic four  */}
        <div className="relative group cursor-pointer ">
          <img
            className="inset-0 absolute  opacity-0 group-hover:opacity-100 duration-500 -top-6"
            src={four}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-500">
            Fantastic Four
          </span>
        </div>
        {/* Wakandans */}
        <div className="relative group cursor-pointer">
          <img
            className="inset-0 opacity-0 absolute group-hover:opacity-100 -top-3 duration-500 "
            src={wakanda}
            alt=""
          />
          <span className="group-hover:opacity-0 transition-opacity duration-500">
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

      <div className="absolute top-[50%] rotate-6 w-full pointer-events-none ">
        <Bar />
      </div>

      <div className="flex translate-y-30 w-full px-16 items-center justify-between flex-row font-milk mb-50">
        <div className="flex flex-col gap-2">
          <h6 className="flex items-center gap-2 tracking-[5px]">
            <img className="h-6" src={doom_logo} alt="" />
            Doomsday Story
          </h6>
          <p className=" text-[#6d6d6d] max-w-sm text-[11px] tracking-[2px]">
            PART A. . . Earth's Mightiest Heroes reunite as the Avengers face
            their greatest threat yet in Marvel's epic next chapter, Avengers:
            Doomsday...
          </p>
        </div>

        <div className="flex items-center gap-12">
          <a
            href="https://www.fandango.com/avengers-doomsday-2026-237176/movie-overview"
            className="border  px-8 cursor-pointer hover:bg-[#062C24] duration-400 hover:border-[#062C24] rounded-full py-4 flex  gap-2"
          >
            Book now <FontAwesomeIcon icon={faLocationArrow} />
          </a>
          <div className="">
            <img className="h-26 rotate-18" src={doom_logo} alt="" />
          </div>
        </div>
      </div>

      <Bar />
    </div>
  );
};

export default Hero;
