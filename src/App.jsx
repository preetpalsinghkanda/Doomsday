import React from "react";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bar from "./components/Bar";
import Production from "./components/Production";
import Photos from "./components/Photos";
import Director from "./components/Director";
import Countdown from "./components/Countdown";
import Theater from "./components/theater";

const App = () => {
  const [okay, setOkay] = useState(false);

  return (
    <div>
      {!okay ? (
        <div className="font-milk flex items-center gap-3 flex-col justify-center h-screen">
          <h3 className="text-black text-3xl text-red-500 font-extrabold tracking-[5px]">
            disclaimer
          </h3>
          <div className="flex tracking-[1px] px-60 flex-col gap-2">
            <p className="text-center">
              Neither i nor my project are affiliated with, endorsed by, or
              officially connected to Marvel Studios, Marvel Entertainment,
              Avengers:Doomsday, its directors, producers,cast or any associated
              organizations.
            </p>
            <p className="text-center">
              This project is an unofficial, fan made project created for
              educational and entertainment purposes only. All
              characters,names,logos, images, posters , card and other
              intellectual property belong to their respective owners. No
              copyright or trademark infringement is intended
            </p>
          </div>

          <button
            onClick={() => setOkay(true)}
            className=" cursor-pointer rounded-2xl px-6 text-white tracking-[2px] py-2 bg-[#000000e5]"
          >
            all right
          </button>
        </div>
      ) : (
        <div className="bg-black  h-screen max-w-[100rem]">
          <Navbar />
          <Hero />
          <Production />
          <Photos />
          <Director />
          <Theater />
          <Countdown />
        </div>
      )}
    </div>
  );
};

export default App;
