import React from "react";

const Director = () => {
  return (
    <div className=" px-15   items-center justify-between flex font-milk uppercase text-black border-white">
      <div className=" flex flex-col items-end font-[600]">
        <h2 className="text-[7rem] leading-none">directed</h2>
        <span className="text-[7rem] flex justify-between items-center  w-full leading-none"><span className="text-xl tracking-[8px] text-[#00000068]">gallery 17/26</span>by</span>
      </div>
      <div className="outline-none border-2 h-35 "></div>
      <div className="leading-none flex flex-col font-extrabold justify-end ">
        <span className="text-4xl">The</span>
        <h2 className="text-[7rem] leading-none">Russo brothers</h2>
        <div className="flex justify-evenly  text-white bg-black text-3xl tracking-[5px]"><span>Anthony Russo</span> and <span>Joe Russo</span></div>
      </div>
    </div>
  );
};

export default Director;
