import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const Photos = () => {
  const imgOfDoom = [
    "https://i.pinimg.com/736x/27/b9/5e/27b95edf72aa2ea5465796599dcdbb78.jpg",
    "https://i.pinimg.com/1200x/bf/ff/ff/bfffffef623488f15c618f1a16e96d52.jpg",
    "https://i.pinimg.com/736x/d8/d3/fb/d8d3fbd81867b74943dfcb2f733c42e6.jpg",
    "https://i.pinimg.com/736x/b5/a0/15/b5a015ec3e6968cfaf049706741ad817.jpg",
  ];

  return (
    <div className="border  relative border-b-10 rounded-bl-[70px] flex  rounded-br-[70px] text-white h-40 bg-black border-[#102C25]">
      <div className="flex left-15 group  -bottom-16 absolute items-center justify-center w-30 rounded-full cursor-pointer h-30 bg-[#0A3422]  ">
        <FontAwesomeIcon
          className="group-hover:fa-shake  text-white text-2xl"
          icon={faArrowLeft}
        />
      </div>

      <div className="h-80 w-59  absolute left-1/2 -translate-x-1/2   ">
        <img
          className="h-full absolute rounded-2xl rotate-8 w-full  object-cover"
          src="https://i.pinimg.com/736x/27/b9/5e/27b95edf72aa2ea5465796599dcdbb78.jpg"
          alt=""
        />
      </div>

      <div className="flex group right-15 -bottom-16 absolute items-center justify-center w-30 h-30 rounded-full bg-white cursor-pointer">
        <FontAwesomeIcon
          className="group-hover:fa-shake  text-black text-2xl"
          icon={faArrowRight}
        />
      </div>
    </div>
  );
};

export default Photos;
