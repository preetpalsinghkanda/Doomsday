import React from "react";
import logo_production from "../assets/logo.png";
import doomLogo from "../assets/doom_logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/free-solid-svg-icons";

const Production = () => {
  return (
    <div className="border-white justify-between  py-20 flex border px-16 bg-black text-white">
      <div className="flex flex-col gap-5">
        <div className="tracking-[5px] flex font-milk gap-2 ">
          <img className="h-6" src={doomLogo} alt="" />
          production
        </div>
        <div className="h-16  w-fit">
          <img
            className="h-full w-full object-contain"
            src={logo_production}
            alt=""
          />
        </div>
      </div>

      <div className="flex gap-3 font-milk ">
        <div className="h-30  flex-col w-30 duration-500 transition-all ease-out   cursor-pointer relative text-black group bg-white rounded-full flex items-center justify-center">
          <span className="text-[20px] font-bold">trailer</span>
          <span className="font-bebas text-5xl">3:15"</span>
          <a
            href="https://youtu.be/Wb8Tq_HD4E8?si=4CJRCxxgvsbWYCO_"
            className="absolute transition-all duration-300  opacity-0 group-hover:opacity-100 -bottom-2 right-0"
          >
            <FontAwesomeIcon
              className="text-5xl"
              fade
              icon={faCirclePlay}
              style={{ color: "green" }}
            />
          </a>
        </div>
        <div className="h-30 border w-30 rounded-full flex items-center justify-center "></div>

        <div className="h-30 w-30 border rounded-full flex items-center justify-center"></div>
      </div>

      <div>
        <p className="w-72 text-justify border-l-2 border-[#2E5C38] px-2.5">
          "ROBERT DOWNEY JR. IS SET TO RETURN TO THE MCU, BUT THIS TIME, HE'S
          NOT PLAYING IRON MAN / HE'S DOCTOR DOOM"
        </p>
      </div>
    </div>
  );
};

export default Production;
