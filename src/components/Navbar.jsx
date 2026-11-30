import React from "react";
import logo from "../assets/doomsday.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faGripLines,
} from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";

const Navbar = () => {
  return (
    <div className=" py-6 mb-14  text-white bg-black px-16 flex items-center justify-between ">
      <div className="h-12">
        <img className="h-full w-full object-contain" src={logo} alt="" />
      </div>
      <ul className="uppercase tracking-[2px] text-[14px] gap-10 flex item-center font-milk">
        <li className="cursor-pointer hover:text-[#486719] duration-200  hover:font-bold  ">
          Top Casts
        </li>
        <li className="cursor-pointer hover:text-[#486719] duration-200  hover:font-bold">
          Production
        </li>
        <li className="cursor-pointer duration-200 hover:text-[#486719] hover:font-bold">
          Box Office
        </li>
        <li className="cursor-pointer hover:text-[#486719] duration-200  hover:font-bold">
          Infinity Vision
        </li>
      </ul>
      <div className="flex gap-1">
        <span className="h-13 w-13 flex items-center justify-center border-2 rounded-full hover:bg-[#012722] hover:border-0 duration-50 cursor-pointer text-[18px] hover:text-[22px]">
          <FontAwesomeIcon style={{}} className="" icon={faMagnifyingGlass} />
        </span>
        <span className="h-13 w-13 rounded-full flex items-center justify-center border-2 hover:bg-[#012722] duration-50 cursor-pointer hover:border-0 text-[18px] hover:text-[22px]">
          <FontAwesomeIcon style={{}} icon={faUser} />
        </span>
        <span className="h-13 bg-white w-13 flex items-center justify-center rounded-full border-2 cursor-pointer">
          <FontAwesomeIcon
            className="text-[22px] hover:text-[30px] duration-155 "
            style={{ color: "black" }}
            icon={faGripLines}
          />
        </span>
      </div>


      
    </div>
  );
};

export default Navbar;
