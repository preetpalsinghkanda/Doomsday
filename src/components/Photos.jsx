import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import {
  faYoutube,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Photos = () => {
  const imgOfDoom = [
    "https://i.pinimg.com/736x/27/b9/5e/27b95edf72aa2ea5465796599dcdbb78.jpg",
    "https://i.pinimg.com/1200x/bf/ff/ff/bfffffef623488f15c618f1a16e96d52.jpg",
    "https://i.pinimg.com/1200x/02/71/14/027114f24225e4b051a97b64b9ea5050.jpg",
    "https://i.pinimg.com/736x/d8/d3/fb/d8d3fbd81867b74943dfcb2f733c42e6.jpg",
    "https://i.pinimg.com/736x/b5/a0/15/b5a015ec3e6968cfaf049706741ad817.jpg",
    "https://i.pinimg.com/736x/04/5d/f4/045df4c3ff89753c49334ed76679b870.jpg",
    "https://i.pinimg.com/736x/b2/3a/af/b23aaf69d8566db1ba5ecaa1187f44be.jpg",
    "https://i.pinimg.com/736x/62/57/13/625713debd3b3ef1aa45c566a3b8d738.jpg",
  ];

  const [img, setImg] = useState(0);
  const [rotate, setRotate] = useState(-8);

  function nextImg() {
    randomRotate();
    setImg((x) => (x + 1) % imgOfDoom.length);
  }

  function prevImg() {
    randomRotate();
    setImg((x) => (x - 1 + imgOfDoom.length) % imgOfDoom.length);
  }

  function randomRotate() {
    setRotate(Math.floor(Math.random() * 37) - 18);
  }

  return (
    <div className="  relative border-b-10 rounded-bl-[70px] flex  mb-50  rounded-br-[70px] text-white h-60 bg-black border-[#102C25]">
      <div className="font-milk tracking-[5px]">
        <div className="absolute left-15">
          <h6>Motion Picture Association</h6>
          <span className="text-[#5d5c5c]">(MPA)</span>
          <p className="flex items-center">
            PG-
            <span className="text-[#099b18] text-3xl font-extrabold">13</span>
          </p>
        </div>
        <div
          onClick={prevImg}
          className="flex left-15 group  -bottom-16 absolute items-center justify-center w-30 rounded-full cursor-pointer h-30 bg-[#0A3422]  "
        >
          <FontAwesomeIcon
            className="group-hover:fa-shake  text-white text-2xl"
            icon={faArrowLeft}
          />
        </div>
      </div>

      <div className="h-80 w-59  absolute left-1/2 -translate-x-1/2  translate-y-1/5  ">
        <img
          key={img}
          style={{ rotate: `${rotate}deg` }}
          className={`h-full absolute rounded-2xl z-40  w-full  object-cover`}
          src={imgOfDoom[img]}
          alt=""
        />

        <img
          className="h-full absolute rounded-2xl   w-full rotate-6 object-cover"
          src="https://i.pinimg.com/1200x/7f/d2/2c/7fd22c4c1f41b5703637aa71e8d986b0.jpg"
          alt=""
        />
        <img
          className="h-full absolute rounded-2xl   w-full -rotate-16 object-cover"
          src="https://i.pinimg.com/736x/87/6e/b6/876eb662a38f9a1155b4fbb8bc350b01.jpg"
          alt=""
        />
        <img
          className="h-full absolute rounded-2xl   w-full rotate-14 object-cover"
          src="https://i.pinimg.com/1200x/00/95/5a/00955aace30018192752f1e9123f6c57.jpg"
          alt=""
        />
      </div>

      <div className="">
        <div className="absolute right-15 flex gap-2">
          <a
            href="https://www.instagram.com/marvel"
            className="bg-[#242424] hover:bg-white duration-500 hover:text-black rounded-full text-2xl p-2 "
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href="https://x.com/Marvel"
            className="bg-[#242424] rounded-full text-2xl p-2 duration-500 hover:text-black hover:bg-white "
          >
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
          <a
            href="https://www.youtube.com/@marvel"
            className="bg-[#242424] p-2 text-2xl rounded-full duration-500 hover:text-black hover:bg-white"
          >
            <FontAwesomeIcon icon={faYoutube} />
          </a>
        </div>
        <div
          onClick={nextImg}
          className="flex group   right-15 -bottom-16 absolute items-center justify-center w-30 h-30 rounded-full bg-white cursor-pointer"
        >
          <FontAwesomeIcon
            className="group-hover:fa-shake  text-black text-2xl"
            icon={faArrowRight}
          />
        </div>
      </div>
    </div>
  );
};

export default Photos;
